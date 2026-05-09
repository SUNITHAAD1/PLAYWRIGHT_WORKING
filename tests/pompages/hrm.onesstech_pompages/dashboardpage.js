class DashboardPage
{
    constructor(page){
        this.companydashboard=page.locator(".btn btn-secondary ot-dropdown-btn dropdown-toggle")
        this.myDashboard=page.getByText("My Dashboard")
        this.employeeModule=page.getByRole("textbox=Employee")
        this.Departments=page.getByRole("textbox=Departments")
        
    }
}
export default DashboardPage