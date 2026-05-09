class homepage{
    constructor(page){
        this.dashboard=page.locator("//span[text()='Dashboard']")
        this.changepassword=page.locator("//a[@href='change-password.php']")
        this.profile=page.locator("(//a[@href='profile.php'])[2]")
        this.request_a_quote=page.locator("(//a[@href='get-quote.php'])[2]")
        this.createticket=page.locator("(//a[@href='create-ticket.php'])[1]")
        this.viewticket=page.locator("(//a[@href='view-tickets.php'])[1]")
}
    async homepagebusinesslogic_createticket()
    {
       await this.createticket.click()
    }
    async homepagebusinesslogic_viewticket()
    {
       await this.viewticket.click()
    }


}
export default homepage