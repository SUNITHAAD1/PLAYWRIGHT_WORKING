class Loginp{
    constructor(page){
         this.username=page.getByLabel("Email ")
         this.password=page.getByLabel("Password ")
         this.signin_btn=page.locator("button[type='submit']")
        }
     async loginoperationmethod(usern,password)
    {
        await this.username.fill("email")
        await this.password.fill("password")
        await this.signin_btn.click()
    }

}
export default Loginp