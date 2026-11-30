
export class BasePage {

    protected currentUrl: string = "";
    protected pageTitle: string = "";

    // Navigate to a URL
    navigateTo(url: string): void {

        this.currentUrl = url;

        console.log("Navigating to:", this.currentUrl);
    }

    // Get page title
    getPageTitle(): string {

        return this.pageTitle;
    }

}
