//start - import

import { fragment } from './android/widget/fragmentImpl';

//end - import

import { Fragment, Inject } from './app/Fragment';
import { NavController, InjectController } from './navigation/NavController';
import { ScopedObject } from './app/ScopedObject';
export default class Index extends Fragment{
	//start - body
        @InjectController({})
        navController!: NavController;
        @Inject({ id: "@+id/nav_host_fragment_container" })

        private nav_host_fragment_container!:fragment;

		static createInstance () {
			return new Index();
		}
        async goToPreviousScreen() {
            await this.navController.reset().popBackStack().executeCommand();
        }        
        //end - body
    constructor() {
        super();
    }
    
    public onCreate(obj:any) {
    	//alert("If you receive this  alert, you are good to write your first program");
    }
}