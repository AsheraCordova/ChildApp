import ErrorFragment from './ErrorFragment';
import ErrorDetailFragment from './ErrorDetailFragment';
 
//start - import

import Dashboard from './Dashboard';

import Home from './Home';

import Index from './Index';

//end - import

export const fragmentMapper : any = {
  'layout/error.xml': ErrorFragment,
  'layout/error_detail.xml': ErrorDetailFragment,
	//start - body
    
     'layout/dashboard.xml': Dashboard,
    
     'layout/home.xml': Home,
    
     'layout/index.xml': Index,
    
     //end - body
};