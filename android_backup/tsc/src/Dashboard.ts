
//start - import

//end - import
import { Fragment, Inject } from './app/Fragment';
import { NavController, InjectController } from './navigation/NavController';
import { ScopedObject } from './app/ScopedObject';
import { fragment } from './android/widget/fragmentImpl';
//start - className
export default class Dashboard extends Fragment
//end - className
{
        //start - body
        @InjectController({})
        navController!: NavController;
        
		static createInstance () {
			return new Dashboard();
		}
        async goToPreviousScreen() {
            await this.navController.reset().popBackStack().executeCommand();
        }        
        //end - body

        @Inject({ id: "@+id/nav_host_fragment_container" })
        private nav_host_fragment_container!:fragment;
        async goBack() {
            await this.nav_host_fragment_container.popBackStack();
            this.executeCommand(this.nav_host_fragment_container);
        }  

}
        