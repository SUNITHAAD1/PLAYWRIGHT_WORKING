class Dashboard
{
    /**
     * 
     * @param {import("@playwright/test").Page} page 
     */
    
    constructor(page)
    {
        this.alertmsg=page.getByText("Login successful.")
        this.home=page.locator("//a[@href='/?section=home']")
        this.sales=page.locator("//a[@href='/leads/leads-view/?section=sales']")
        this.people=page.locator("//a[@href='/accounts/accounts-view/?section=people']")
        this.analytics=page.locator("//a[@href='/reports/reports-list-view/?section=analytics']")
        this.sechdule=page.locator("//a[@href='/calendar/calendar-view/?section=schedule']")
        this.myJobs=page.locator("//a[@href='/review-process/review-jobs/?section=my_jobs']")

        this.alertmsg=page.getByText("Login successful.")
        this.profileicon=page.locator("//img[@src='https://ui-avatars.com/api/?name=Adam&background=random']")
        // after clicking on profile icon you can see --> settings  --> Logout
        this.setting=page.getByText("My Settings")
        this.logouticon=page.getByText("Logout")

    }
          async logoutmethod()
          {
            await this.profileicon.click()
            await this.logouticon.click()
          }

}       export default Dashboard