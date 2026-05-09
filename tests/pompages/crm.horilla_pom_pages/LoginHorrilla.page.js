class LoginHorrilla
{       /**
     * 
     * @param {import("@playwright/test").Page} page 
     */
    
    constructor(page)
    {
        this.usn=page.getByLabel("Username")
        this.pwd=page.getByLabel("Password")
        this.signin=page.locator("//button[@type='submit']")
     }
    async loginlogic(usernamee,passwordd)
    {
        await this.usn.fill(usernamee)
        await this.pwd.fill(passwordd)
        await this.signin.click()
    }
}export default LoginHorrilla