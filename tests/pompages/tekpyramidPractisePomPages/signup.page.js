class signup{
    constructor(page){
        this.textboxname=page.locator("#name")
        this.email=page.locator("input#email")
        this.pwd=page.locator("input#password")
        this.rpwd=page.locator("input#cpassword")
        this.contactnumber=page.locator("input#txtpassword")
        this.rmale=page.locator("//input[@type='radio' and @value='m']")
        this.rfemale=page.locator("//input[@type='radio' and @value='f']")
        this.submit=page.locator("//input[@value='Submit']")

    }
    
    async signup_page(ename,emailid,password,retypepwd,contact)
    {
         await this.textboxname.fill(ename)
         await this.email.fill(emailid)
         await this.pwd.fill(password)
         await this.rpwd.fill(retypepwd)
         await this.contactnumber.fill(contact)
         await this.rmale.click()
         await this.submit.click()
    }
}
export default signup