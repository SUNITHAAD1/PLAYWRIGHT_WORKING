class Sales
{
        /**
     * 
     * @param {import("@playwright/test").Page} page 
     */

        constructor(page)
        {
            this.leadsButton=page.getByText("Leads")
            this.newbutton_lead=page.locator("#lead-create")
        }

        async salesleadcreate_newbutton()
            {
                await this.leadsButton.click()
                await this.newbutton_lead.click()
            }

}   export default Sales