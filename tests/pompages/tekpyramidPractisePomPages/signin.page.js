class signin{
    constructor(page){
        this.emailtextbox=page.locator("input#txtusername")
        this.pwdtextbox=page.locator("input#txtpassword")
        this.submitbutton=page.getByRole("button",{name:'Login'})
    
    }
    async signin_page(email,pwd){
        await this.emailtextbox.fill(email)
        await this.pwdtextbox.fill(pwd)
        await this.submitbutton.click()
    }

}
export default signin