import { type APIRequestContext, expect, request } from '@playwright/test';

const GUERRILLA_MAIL_API = 'https://api.guerrillamail.com/ajax.php';

interface IEmailMessage {
  mail_from: string;
  mail_timestamp: number;
  mail_read: number;
  mail_date: string;
  reply_to: string;
  mail_subject: string;
  mail_excerpt: string;
  mail_id: number;
  att: number;
  content_type: string;
  mail_recipient: string;
  source_id: number;
  source_mail_id: number;
  mail_body: string;
  size: number;
}

interface ICreateEmailResponse {
  sid_token: string;
  email_addr: string;
}

interface ISetEmailResponse {
  alias_error: string;
  alias: string;
  email_addr: string;
  email_timestamp: number;
  site_id: number;
  sid_token: string;
  site: string;
  auth: {
    success: boolean;
    error_codes: string[];
  };
}


interface IUsernameAndLink {
  username: string;
  passwordLink: string;
}

let token = '';

const apiContext: Promise<APIRequestContext> = request.newContext({
  baseURL: GUERRILLA_MAIL_API,
  ignoreHTTPSErrors: true,
  timeout: 30000,
  extraHTTPHeaders: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});

export async function retryRequest<T>(requestFunction: () => Promise<T>, retries = 5, delayMs = 10_000): Promise<T> {
  let result: T | undefined;

  await expect(async () => {
    result = await requestFunction();
  }).toPass({ timeout: retries * delayMs, intervals: [delayMs] });

  if (result === undefined) {
    throw new Error(`Request failed after ${retries} attempts.`);
  }
  return result;
}

export async function createEmailAccount(emailAddress = ''): Promise<string> {
  const context = await apiContext;

  return retryRequest(
    async () => {
      if (emailAddress) {
        const setEmailResponse = await context.post('', {
          params: { f: 'set_email_user', email_user: emailAddress },
        });

        if (!setEmailResponse.ok()) {
          throw new Error(`Failed to set email address: ${setEmailResponse.status()} ${setEmailResponse.statusText()}`);
        }

        const setEmailData = (await setEmailResponse.json()) as ISetEmailResponse;
        token = setEmailData.sid_token;
        return setEmailData.email_addr;
      }

      // Otherwise, generate a random email
      const response = await context.get('', { params: { f: 'get_email_address' } });

      if (!response.ok()) {
        throw new Error(`Failed to create email account: ${response.status()} ${response.statusText()}`);
      }

      const data = (await response.json()) as ICreateEmailResponse;
      token = data.sid_token;
      return data.email_addr; // Return the generated email
    },
    3,
    5000
  );
}

export async function getEmailDetails(emailId: string): Promise<IEmailMessage> {
  if (!token) {
    throw new Error('No token for this email. Maybe you need to call createEmailAccount() first.');
  }
  if (!emailId) {
    throw new Error('No email ID is provided.');
  }

  const context = await apiContext;
  const response = await context.get('', {
    params: {
      f: 'fetch_email',
      email_id: emailId,
      sid_token: token,
    },
  });

  if (!response.ok()) {
    throw new Error(`Failed to fetch email details: ${response.status()} ${response.statusText()}`);
  }

  return (await response.json()) as IEmailMessage;
}

export async function getExistingEmailIds(): Promise<Set<number>> {
  if (!token) {
    throw new Error('No token for this email. Maybe you need to call createEmailAccount() first.');
  }

  const context = await apiContext;
  const response = await context.get('', {
    params: { f: 'get_email_list', sid_token: token, offset: 0 },
  });

  if (!response.ok()) {
    throw new Error(`Failed to fetch emails: ${response.status()} ${response.statusText()}`);
  }

  const data = (await response.json()) as { list: IEmailMessage[] };

  return new Set(data.list.map((email) => email.mail_id));
}

export async function waitForUsernameAndPasswordLink(timeout = 60000, interval = 5000): Promise<IUsernameAndLink> {
  if (!token) {
    throw new Error('No token for this email. Maybe you need to call createEmailAccount() first.');
  }

  const context = await apiContext;
  let username: string | null = null;
  let passwordLink: string | null = null;
  const seenEmailIds = await getExistingEmailIds();

  const tryFetchingNewEmails = async (): Promise<IEmailMessage[]> => {
    const response = await context.get('', {
      params: { f: 'get_email_list', sid_token: token, offset: 0 },
    });

    if (!response.ok()) {
      throw new Error(`Failed to fetch emails: ${response.status()} ${response.statusText()}`);
    }

    const data = (await response.json()) as { list: IEmailMessage[] };
    return data.list.filter((email) => !seenEmailIds.has(email.mail_id));
  };

  await expect(async () => {
    const newEmails = await tryFetchingNewEmails();

    for (const email of newEmails) {
      const emailDetails = await getEmailDetails(email.mail_id.toString());

      // Check for username email
      const usernameMatch = emailDetails.mail_body.match(/Your username is: (\w+)/);
      if (usernameMatch && usernameMatch[1]) {
        username = usernameMatch[1];
      }

      // Check for password link email
      const linkMatch = emailDetails.mail_body.match(/To set your password, please click here\.?\s*(\S+)/);
      if (linkMatch && linkMatch[1]) {
        passwordLink = linkMatch[1];
      }

      // If both username and link are found, stop polling
      if (username && passwordLink) {
        return;
      }
    }

    throw new Error('Username or password link not extracted yet.');
  }).toPass({
    timeout,
    intervals: [interval],
  });

  if (username && passwordLink) {
    return { username, passwordLink };
  }

  throw new Error('Username or password link not received within the timeout period.');
}

export async function waitForVerificationCode(timeout = 120_000, interval = 5000): Promise<string> {
  if (!token) {
    throw new Error('No token for this email. Maybe you need to call createEmailAccount() first.');
  }

  const context = await apiContext;
  let verificationCode: string | null = null;
  const seenEmailIds = await getExistingEmailIds();

  const tryFetchingNewEmail = async (): Promise<IEmailMessage | null> => {
    const response = await context.get('', {
      params: { f: 'get_email_list', sid_token: token, offset: 0 },
    });

    if (!response.ok()) {
      throw new Error(`Failed to fetch emails: ${response.status()} ${response.statusText()}`);
    }

    const data = (await response.json()) as { list: IEmailMessage[] };
    return data.list.find((email) => !seenEmailIds.has(email.mail_id)) || null;
  };

  await expect(async () => {
    const newEmail = await tryFetchingNewEmail();
    if (newEmail) {
      const emailDetails = await getEmailDetails(newEmail.mail_id.toString());
      const codeMatch = emailDetails.mail_body.match(/Your username is: (\d{5,9})/);
      if (codeMatch && codeMatch[1]) {
        verificationCode = codeMatch[1];
        return;
      }
    }

    throw new Error('Verification code not extracted yet.');
  }).toPass({
    timeout,
    intervals: [interval],
  });

  if (verificationCode) {
    return verificationCode;
  }

  throw new Error('Verification code not received within the timeout period.');
}
