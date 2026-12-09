import { Locator, Page } from '@playwright/test';

export class DatepickerPage {
  readonly page: Page;
  readonly commonDatepickerInput: Locator;
  readonly rangeDatepickerInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.commonDatepickerInput = page.getByPlaceholder('Form Picker');
    this.rangeDatepickerInput = page.getByPlaceholder('Range Picker');
  }

  /**
   * Picks a date N days from today in the "Common Datepicker".
   * @returns the text the input is expected to show, e.g. "Dec 12, 2026"
   */
  async selectCommonDatepickerDateFromToday(numberOfDaysFromToday: number): Promise<string> {
    await this.commonDatepickerInput.click();
    return this.selectDateInTheCalendar(numberOfDaysFromToday);
  }

  /**
   * Picks a start and an end date in the "Datepicker With Range".
   * @returns the text the input is expected to show, e.g. "Dec 12, 2026 - Dec 27, 2026"
   */
  async selectDatePickerWithRangeFromToday(startDayFromToday: number, endDayFromToday: number): Promise<string> {
    await this.rangeDatepickerInput.click();
    const start = await this.selectDateInTheCalendar(startDayFromToday);
    const end = await this.selectDateInTheCalendar(endDayFromToday);
    return `${start} - ${end}`;
  }

  private async selectDateInTheCalendar(numberOfDaysFromToday: number): Promise<string> {
    const date = new Date();
    date.setDate(date.getDate() + numberOfDaysFromToday);
    const expectedDay = date.getDate().toString();
    const expectedMonthShort = date.toLocaleString('en-US', { month: 'short' });
    const expectedMonthLong = date.toLocaleString('en-US', { month: 'long' });
    const expectedYear = date.getFullYear();
    const expectedMonthAndYear = ` ${expectedMonthLong} ${expectedYear} `;

    const header = this.page.locator('nb-calendar-view-mode');
    const nextMonthButton = this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]');
    while (!(await header.textContent())?.includes(expectedMonthAndYear)) {
      await nextMonthButton.click();
    }

    // Only cells of the month on screen; days of the next or previous month carry "bounding-month".
    await this.page
      .locator('.day-cell.ng-star-inserted:not(.bounding-month)')
      .getByText(expectedDay, { exact: true })
      .click();

    return `${expectedMonthShort} ${expectedDay}, ${expectedYear}`;
  }
}
