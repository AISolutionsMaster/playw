import { Locator } from "@playwright/test";
import { BaseUserDetailsSection } from "../BaseUserDetailsPage";
import { BasePage } from "../BasePage";

export class DirectorDetailsSection extends BaseUserDetailsSection {
  constructor(container: Locator, sectionId: string, index: number, base: BasePage) {
    super(container, sectionId, index, base);
  }
}