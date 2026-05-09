class clientpage
{
    /**
     * 
     * param {import("@playwright/test").Page} page
     */

    constructor(page)
    {
        this.clientname=page.locator("//input[@placeholder='Name']");
        this.email=page.getByPlaceholder("Email");
        this.phone=page.getByPlaceholder("Phone");
        this.website=page.getByPlaceholder("Website")
        this.address=page.getByPlaceholder("Address")


    }

    async clientpagemethod()
    {
        await this.clientname.fill("")
        await this.email.fill("")




    }





}