import * as pptr from "puppeteer";

export default class PuppeteerManager {
    private _b: pptr.Browser|null;
    private _b_curr: pptr.Page;

    constructor(url: URL, headless: boolean, browser?: pptr.SupportedBrowser) {
        this._b = null;
        //@ts-ignore
        this._b_curr = pptr.Page;
        this._init_(url, headless, browser ?? 'chrome'); //fuck chromium btw
    }
    private async _init_(url: URL|string, headless: boolean, browser: pptr.SupportedBrowser) {
        this._b = await pptr.launch({ headless, browser,
            args: [
                '--use-fake-ui-for-media-stream',
                '--use-fake-device-for-media-stream',
                '--no-sandbox',
                '--allow-file-access-from-files',
                '--use-file-for-fake-video-capture=./assets/fake_camera.y4m',
                '--use-file-for-fake-audio-capture=./assets/fake_mic.wav'
            ]
        });
        this._b_curr = await this._b.newPage();

        await this._b_curr.setViewport({ width: 800*1.5, height: 600*1.5 });//idk but ig lol
        //@ts-ignore
        await this._b_curr.goto(url);
    }

    public async startMeetSession(name: string) {
        await this._b_curr.focus('input.qdOxv-fmcmS-wGMbrd#c12');
        await this._b_curr.keyboard.type(name, {delay:30});

        await this._b_curr.click('button.UywwFc-LgbsSe.UywwFc-LgbsSe-OWXEXe-SfQLQb-suEOdc.UywwFc-LgbsSe-OWXEXe-dgl2Hf.UywwFc-LgbsSe-OWXEXe-wdeprb-kBPtTb-NBtyUd.UywwFc-StrnGf-YYd4I-VtOx3e.tusd3.IyLmn.QJgqC');
    }
}
