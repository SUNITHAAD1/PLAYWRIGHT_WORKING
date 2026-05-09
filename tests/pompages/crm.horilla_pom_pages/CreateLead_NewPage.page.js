class CreateLead_NewPage
{
    /**
     * 
     * @param {import("@playwright/test").Page} page 
     */
    constructor(page)
    { 
        this.single_step_Form=page.getByText("Single-Step Form")
        this.firstname=page.getByPlaceholder("Enter First Name")
        this.lastname=page.getByPlaceholder("Enter Last Name")
        this.email=page.getByPlaceholder("Enter Email")
        this.contactnumber=page.getByPlaceholder("Enter Contact Number")
        //dropdowns
        this.leadsource_option=page.locator("//select[@name='lead_source']")
        this.leadstatus=page.locator("//select[@name='lead_status']")
        this.company=page.getByPlaceholder("Enter Company")
      
        this.totalEmployee=page.getByPlaceholder("Enter Total Employees")
        
        //dropdown
        this.industry=page.locator("#industry_container")

        this.annualRevenue=page.getByPlaceholder("Enter Annual Revenue")
        this.save=page.getByRole("button",{name:'submit'})
    }
        async new_leadCreateMethod(fnn,lnn,complete_emailidn,mobn)
        {
                await this.single_step_Form.click();
                await this.firstname.fill(fnn)
                await this.lastname.fill(lnn)
                await this.email.fill(complete_emailidn)
                await this.contactnumber.fill(mobn)
                await this.leadsource_option.selectOption({value:'campaign'})
                await this.leadstatus.selectOption({label:'Qualified'})
                await this.company.click()
                await this.company.fill(www.sunitha.com)
                await this.totalEmployee.fill()
                await this.industry.selectOption({value:'manufacturing'})
                await this.annualRevenue.fill(100000)
                await this.save.click()
        }
} export default CreateLead_NewPage