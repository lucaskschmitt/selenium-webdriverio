import { browser } from '@wdio/globals'

export default class Page {
    /**
    * Opens a sub page of the page
    * @param path 
    */
    open (path) {
        return browser.url(`http://lojaebac.ebaconline.art.br${path}`)
    }
}
