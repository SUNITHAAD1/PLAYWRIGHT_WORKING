class landin
{   
    constructor(page){
        this.si=page.locator("(//a[@href='registration.php'])[2]")
    }
    async landin_page(){
     await this.si.click()             
    }
}
export default landin