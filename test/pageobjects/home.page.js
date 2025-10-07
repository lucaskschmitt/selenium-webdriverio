import {browser} from '@wdio/globals'
import Page from './page.js';

class HomePage extends Page {
    get title(){
        return browser.getTitle()
    }
    open(){
        return super.open("/")
    }
}


export default new HomePage();
