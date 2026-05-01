// ==UserScript==
// @name         Midishow 宇宙最强下载器 (SUPER Midishow Downloader)
// @namespace    gtd232/midishow_downloader
// @version      01441635
// @description  在当前页面宇宙最强地下载Midishow上的文件-无需积分! Download a midi file from current MidiShow page - No Points Required!
// @author       Gtd232
// @license      MIT
// @icon         data:image/webp;base64,UklGRvwEAABXRUJQVlA4IPAEAAAQIwCdASqAAIAAP3Gew1q0qqg2L5c82sAuCWwAxJT8V1Fo7vecreCc9PpwChd7eycOyg/K6caM9XviF3U27n3e7qs4AKLpzE/TX9OnlQMEbRt511OXdTRyR5sthteUFFCDHu4SK7LMTFaYgK0hkXSQskwO+iBm2f+1RmwF1FjEYRM/3H80l8Y8lS4tUO2+aSMlAf6MJklEee+/hUOVpB+X4Rh3DTh9OHH/s/ewjZR8kFEpWhMqAghCoIcE+VjeqIt0nIxiP6z21M/PU9yNVdj0itE0uPsQ8aZDe137PISpBrmvtAr6LCgKa0bfVNSVVkrq0xyT8HrvJz2Q+tj6cHPPkjYbSvrVefA70GEBds3oVRVUjciua/JH01qVt45c0jCgAP7gOmdw7+N7tPKDSYXr9L/IF6nGAIGwNjzdDZPLe70b4VxZQZeBuIFYRAgD9wNELQY3aIt6ijiV1N94xvm0Sns3VcJSXt7JMHWk14mmo/IXf1pzaPJPUMthzqzNygHtaqBjoYk6dtF/3pWI1oKo2xTy6gryNRbf/4AoayWgSEdGIo/tVaC/jSV4mtOD2goMqpiYX18chvQF7Xx58O1eZKK2AdYSjRzcvd4qrqVS+Mo4VSOg/1T73Jdpsjt7grSz96MAfEtI/rnbk52QaMKGXUudmyXCl85YP26Lj42UZRuIIuo17rTBaLYKHKobSUqVDc4PsBNWPGTXO++uE76FcCIya5Y6Lgay9gHJVuvI4b6wmu4fSMVYyvq5LHZIO2rBcmilG4LhNU4vuEDk4F41FUHtk202UtqHXGBNiSalfS7kFm244x0Yl3+ir94XOwhd6wLfrRKnFcXCcAMhQLw3r6HAjsEOYro6FRPRw84wo+5zmp+ONcjG24u6ZycrTY9ZPIiAvvhmwKDQ0iSA7Y7yZzLn7VcLsOpLCU4mCkmX4rURy9NxdOmzmfojdYDA/3pi1b++WNH1GHR70xK6cJhbIwPa2CsxmJj4WXQysJy/uGmD48fFqlUwZtv5i2RTwEx4OtBh8q6mNLpH2mX+XORnInZ2ADk2ftxyufULoMxMKjtBxjhyoyDIQVKsXDRw6hC20Mhy/CF/IYecO0v/t2oFV26lJATAZashbymEolBRP8S9TFNc/CVoleWTqIEz+mC3MWJEs64kQBbTanMqDde7wYlE20qWZgucw3IaiXcgBLN76lqqCoLdMtJ42hhbCR9RsAtYVJruvbrHZ3MXr6paHL8W4xcKbbKAtGHNL1QFveFZ9wVhojAbL0Df5J7Mhq54ltYT8l305d6ZC9TNxAEIc0WSjksbLxEalkPZMyQOsLyU5l4xi8akFlFR2/UdP3+YWUQmJMvBoZDJwWWiY40CRBRN3W35jJOxMzrnlvyGd7aRoqubEX1nUF5FN292B1ceJ8YYh5degKDdyJ8DGNWsjkJzrXeVnUkhmJdMfrlPJzujuPX/WgfgG/GGIu9U/tG7MjrtWpXAUK9OHK2TtSZbzDiHVOzL1+Hjzgy2JDROpu7rkNYUKRwTaQ6F2m/uk6m8hTcteSlPkLZJ4qxvvhHsLQMLq57oIGFyy3bTF+9qPb9yrH6Z5IbatkJhdONIrkQgLe/B2f1c/b3JJJsZJnrs16nqmyWmSscpOQTjcPzZCExmr8YGjotRLCLJkosbaZsZ5mB+MGb/pqWHAwuEngAA
// @supportURL   https://github.com/Gtd232/midishow_downloader.user.js
// @match        https://www.midishow.com/midi/*
// @match        https://www.midishow.com/*/midi/*
// @connect      www.midishow.com
// @connect      s.midishow.net
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    const ICON = `data:image/webp;base64,UklGRvwEAABXRUJQVlA4IPAEAAAQIwCdASqAAIAAP3Gew1q0qqg2L5c82sAuCWwAxJT8V1Fo7vecreCc9PpwChd7eycOyg/K6caM9XviF3U27n3e7qs4AKLpzE/TX9OnlQMEbRt511OXdTRyR5sthteUFFCDHu4SK7LMTFaYgK0hkXSQskwO+iBm2f+1RmwF1FjEYRM/3H80l8Y8lS4tUO2+aSMlAf6MJklEee+/hUOVpB+X4Rh3DTh9OHH/s/ewjZR8kFEpWhMqAghCoIcE+VjeqIt0nIxiP6z21M/PU9yNVdj0itE0uPsQ8aZDe137PISpBrmvtAr6LCgKa0bfVNSVVkrq0xyT8HrvJz2Q+tj6cHPPkjYbSvrVefA70GEBds3oVRVUjciua/JH01qVt45c0jCgAP7gOmdw7+N7tPKDSYXr9L/IF6nGAIGwNjzdDZPLe70b4VxZQZeBuIFYRAgD9wNELQY3aIt6ijiV1N94xvm0Sns3VcJSXt7JMHWk14mmo/IXf1pzaPJPUMthzqzNygHtaqBjoYk6dtF/3pWI1oKo2xTy6gryNRbf/4AoayWgSEdGIo/tVaC/jSV4mtOD2goMqpiYX18chvQF7Xx58O1eZKK2AdYSjRzcvd4qrqVS+Mo4VSOg/1T73Jdpsjt7grSz96MAfEtI/rnbk52QaMKGXUudmyXCl85YP26Lj42UZRuIIuo17rTBaLYKHKobSUqVDc4PsBNWPGTXO++uE76FcCIya5Y6Lgay9gHJVuvI4b6wmu4fSMVYyvq5LHZIO2rBcmilG4LhNU4vuEDk4F41FUHtk202UtqHXGBNiSalfS7kFm244x0Yl3+ir94XOwhd6wLfrRKnFcXCcAMhQLw3r6HAjsEOYro6FRPRw84wo+5zmp+ONcjG24u6ZycrTY9ZPIiAvvhmwKDQ0iSA7Y7yZzLn7VcLsOpLCU4mCkmX4rURy9NxdOmzmfojdYDA/3pi1b++WNH1GHR70xK6cJhbIwPa2CsxmJj4WXQysJy/uGmD48fFqlUwZtv5i2RTwEx4OtBh8q6mNLpH2mX+XORnInZ2ADk2ftxyufULoMxMKjtBxjhyoyDIQVKsXDRw6hC20Mhy/CF/IYecO0v/t2oFV26lJATAZashbymEolBRP8S9TFNc/CVoleWTqIEz+mC3MWJEs64kQBbTanMqDde7wYlE20qWZgucw3IaiXcgBLN76lqqCoLdMtJ42hhbCR9RsAtYVJruvbrHZ3MXr6paHL8W4xcKbbKAtGHNL1QFveFZ9wVhojAbL0Df5J7Mhq54ltYT8l305d6ZC9TNxAEIc0WSjksbLxEalkPZMyQOsLyU5l4xi8akFlFR2/UdP3+YWUQmJMvBoZDJwWWiY40CRBRN3W35jJOxMzrnlvyGd7aRoqubEX1nUF5FN292B1ceJ8YYh5degKDdyJ8DGNWsjkJzrXeVnUkhmJdMfrlPJzujuPX/WgfgG/GGIu9U/tG7MjrtWpXAUK9OHK2TtSZbzDiHVOzL1+Hjzgy2JDROpu7rkNYUKRwTaQ6F2m/uk6m8hTcteSlPkLZJ4qxvvhHsLQMLq57oIGFyy3bTF+9qPb9yrH6Z5IbatkJhdONIrkQgLe/B2f1c/b3JJJsZJnrs16nqmyWmSscpOQTjcPzZCExmr8YGjotRLCLJkosbaZsZ5mB+MGb/pqWHAwuEngAA`;

    class MidiShowDownloader {
        constructor() {
            this.requester = this.createRequester();
        }

        createRequester() {
            return (method, url, data = null, headers = {}) => {
                return new Promise((resolve, reject) => {
                    GM_xmlhttpRequest({
                        method,
                        url,
                        data,
                        headers: {
                            "accept": "*/*",
                            "User-Agent": navigator.userAgent,
                            "Connection": "keep-alive",
                            ...headers
                        },
                        anonymous: false,
                        onload: response => {
                            if (response.status >= 200 && response.status < 300) {
                                resolve(response);
                            } else {
                                reject(new Error(`${response.status}\n 请求失败,尝试确保已登录并已验证邮箱. Request failed, try to login and verify email.`));
                            }
                        },
                        onerror: reject,
                        ontimeout: reject
                    });
                });
            };
        }

        etag_decode(origin) {
            origin = String(origin || "")
                .replace(/^W\//, "")
                .replace(/^"/, "")
                .replace(/"$/, "");

            let t = "";
            for (let e = 0; e < origin.length && "00" !== origin.substring(e, e + 2); e += 2) {
                t += String.fromCharCode(parseInt(origin.substring(e, e + 2), 16));
            }
            return t;
        }

        de(t, e) {
            let n, i, s, r, o, a, h = "", u = 0;
            while (u < t.length) {
                n = e.indexOf(t.charAt(u++)) << 2 | (r = e.indexOf(t.charAt(u++))) >> 4;
                i = (15 & r) << 4 | (o = e.indexOf(t.charAt(u++))) >> 2;
                s = (3 & o) << 6 | (a = e.indexOf(t.charAt(u++)));
                h += String.fromCharCode(n);
                if (64 !== o) h += String.fromCharCode(i);
                if (64 !== a) h += String.fromCharCode(s);
            }
            return h;
        }

        getHeader(headers, name) {
            const lines = String(headers || "").split(/\r?\n/);
            name = name.toLowerCase();

            for (const line of lines) {
                const index = line.indexOf(":");
                if (index === -1) continue;

                const key = line.substring(0, index).trim().toLowerCase();
                const value = line.substring(index + 1).trim();

                if (key === name) return value;
            }

            return "";
        }

        getCurrentId() {
            const id = location.href.match(/\d+/g)[0];
            if (id) return Number(id);

            throw new Error("没有找到MIDI ID   MIDI id not found from current url");
        }

        getCsrf(html) {
            const csrf = new DOMParser()
                .parseFromString(html, "text/html")
                .querySelector('meta[name="csrf-token"]')
                ?.getAttribute("content");

            if (!csrf) throw new Error("没有找到 CSRF Token,尝试重新登录. CSRF token not found, try to login again.");
            return csrf;
        }

        getMidiLink(html, id) {
            const document = new DOMParser()
                .parseFromString(html, "text/html");

            const link = document
                    .querySelector(`div[data-id="${id}"]`)
                    ?.getAttribute("data-mid")
                || document
                    .querySelector("[data-mid]")
                    ?.getAttribute("data-mid");

            if (!link) throw new Error("未找到 MIDI 链接 MIDI link not found");
            return link;
        }

        getFileName() {
            const title = document.querySelector("h1")?.textContent?.trim()
                || document.title.replace(/-?\s*MidiShow.*/i, "").trim()
                || `midishow-${this.getCurrentId()}`;

            return title
                    .replace(/[\\/:*?"<>|]/g, "_")
                    .replace(/\s+/g, " ")
                    .trim()
                + ".mid";
        }

        saveFile(file, filename) {
            const bytes = new Uint8Array(file.length);

            for (let i = 0; i < file.length; i++) {
                bytes[i] = file.charCodeAt(i) & 0xff;
            }

            const blob = new Blob([bytes], {
                type: "audio/midi"
            });

            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");

            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        async getMidiFile() {
            const id = this.getCurrentId();
            const html = document.documentElement.outerHTML;
            const csrf = this.getCsrf(html);

            const response1 = await this.requester(
                "POST",
                `https://www.midishow.com/midi/new-file?id=${id}`,
                new URLSearchParams({
                    id
                }).toString(),
                {
                    "X-CSRF-TOKEN": csrf,
                    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                    "X-Requested-With": "XMLHttpRequest"
                }
            );

            const response2 = await this.requester(
                "GET",
                this.getMidiLink(html, id)
                    .replace(/^tokeno#:@!/, "token")
                    .replace("https://www.midishow.com", "https://s.midishow.net")
                    .replace(".mid?", ".js?"),
                null,
                {
                    "X-CSRF-TOKEN": csrf,
                    "X-Requested-With": "XMLHttpRequest"
                }
            );

            const de_e = this.etag_decode(this.getHeader(response1.responseHeaders, "etag"))
                + response1.responseText.substr(56);

            return this.de(response1.responseText.substr(28, 28), de_e)
                + this.de(response2.responseText.substr(3, response2.responseText.length - 5), de_e)
                + this.de(response1.responseText.substr(0, 28), de_e);
        }

        async download() {
            const file = await this.getMidiFile();
            this.saveFile(file, this.getFileName());
        }
    }

    const downloader = new MidiShowDownloader();

    function createButton() {
        const button = document.createElement("button");

        button.innerHTML = `<img src="${ICON}"  alt="图标" /><p>立马下载 MIDI<br>Download Now</p>`;
        button.style.cssText = `
            position: fixed;
            right: 24px;
            bottom: 24px;
            z-index: 999999;
            padding: 10px 16px;
            border: none;
            background: #111827;
            color: #ffffff;
            font-size: 14px;
            font-weight: 600;
        `;

        button.addEventListener("click", async () => {
            try {
                button.disabled = true;
                button.textContent = `<img src="${ICON}"  alt="图标" /><p>立马下载 MIDI<br>Download Now</p>`;

                await downloader.download();

                button.textContent = `<img src="${ICON}"  alt="图标" /><p>我真是太成功了!<br>Successfully Downloaded</p>`;
            } catch (error) {
                console.error(error);
                alert(error.message || error);
                button.textContent = `<img src="${ICON}"  alt="图标" /><p>我真是太失败了!<br>Failed</p>`;
            } finally {
                setTimeout(() => {
                    button.disabled = false;
                    button.textContent = `<img src="${ICON}"  alt="图标" /><p>立马下载 MIDI<br>Download Now</p>`;
                }, 1500);
            }
        });

        document.body.appendChild(button);
    }


    GM_registerMenuCommand("下载当前 MIDI", () => downloader.download());

    createButton();

    // tip at first time
    if (localStorage.getItem("midishow_downloader_warn") !== "true") {
        const tip = document.createElement("div");
        tip.id = "midishow_downloader_tip";
        tip.style.cssText = `
            position: fixed;
            inset: 0;
            z-index: 999999;
            background: rgba(0, 0, 0, 0.95);
            color: white;
        `;
        tip.innerHTML = `
        <img src="${ICON}" alt="图标" style="width: 128px;"/>
        <h1 style="color: white;">欢迎使用 MIDISHOW宇宙最强下载器 !</h1>
        <h1 style="color: white;">Welcome to SUPER Midishow Downloader!</h1>
        <p>
        这个免费的工具可以帮助你在 Midishow 上无需积分地下载 MIDI 文件 -- 且完全免费!
        尽管如此,仍希望用户能够标注作者和版权 -- 这是对创作者付出的劳动的尊重和对知识产权的保护.
        请注意,为正常地下载 MIDI 文件,请确保你已登录 Midishow 并已验证邮箱.
        </p>
        <p>
        This tool is free and helps you download MIDI files from Midishow -- no points required!
        However, we still hope that users can annotate the author and copyright -- this is a respect for the creators' efforts and protection of intellectual property.
        Please note that to download MIDI files, please make sure you are logged in to Midishow and have verified your email.
        </p>
        
        <p>
        Made With ❤️ By Gtd232 (<a href="mailto:hi@gtd232.dev">hi@gtd232.dev</a>)
        <br>
        GitHub: <a href="https://github.com/Gtd232/midishow_downloader.user.js">https://github.com/Gtd232/midishow_downloader.user.js</a>
        </p>
        <button onclick="localStorage.setItem('midishow_downloader_warn', 'true'); document.body.removeChild(document.getElementById('midishow_downloader_tip'));">好的! OK!</button>
        `;
        document.body.appendChild(tip);
    }
})();