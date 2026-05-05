import { useEffect, useRef, useState, type FunctionComponent } from "react";

import './Home.css';

export const Home: FunctionComponent = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [selected, setSelected] = useState<string>('');


  useEffect(() => {
    // iframeRef.current.srcdoc = `
    //   <!DOCTYPE html>
    //   <html>
    //     <head>
    //       <style></style>
    //     </head>
    //     <body>
    //       <p>OK</p>
    //     </body>
    //   </html>
    // `;
    iframeRef.current.contentWindow.document.designMode = "on";
  }, [])

  const handlerPolicy = (selected: string) => {
    const doc = iframeRef.current?.contentDocument;
    const selection = doc?.getSelection();

    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);
    const container = range.commonAncestorContainer;

    const element =
      container.nodeType === 3
        ? container.parentElement
        : container;

    if (element) {
      switch (selected) {
        case 'bold':
          element.style.fontWeight = (element.style.fontWeight === "bold") ? "normal" : "bold";
          break;
        case 'italic':
          element.style.fontStyle = (element.style.fontStyle === "italic") ? "normal" : "italic";
          break;
        case 'underline':
          element.style.textDecoration = (element.style.textDecoration === "underline") ? "none" : "underline"
          break;
        case 'cleft':
          element.style.textAlign = "left";
          break;
        case 'ccenter':
          element.style.textAlign = "center";
          break;
        case 'cright':
          element.style.textAlign = "right"
          break;
        case 'indent':
          if (typeof element.style.textIndent === 'string') {
            console.log(element.style.textIndent.split("px"))
            const text = element.style.textIndent.split("px")[0]
            let numb = 0;
            console.log(text)
            if (!Number.isNaN(text)) numb = 5
            else numb = parseInt(text) + 5;
            // else
            // let numb = parseInt(text);
            // if (numb !== NaN) numb + 5;
            // else numb = 5
            console.log('numb : ', numb)
            element.style.textIndent = numb + "px"
          }
          // element.style.textIndent += "5px";
          // console.log(element.style.textIndent)
          // if (typeof element.style.paddingLeft === 'string') {
            
          // }
          // const pad = element.style.paddingLeft + 4;
          // console.log(pad)
          // element.style.paddingLeft = pad + "px"
          // element.style.paddingLeft = element.style.paddingLeft + "4px"
          break;
      }
      
    }
  }

  return <>
    <div id="container-iframe">
      <div id="panel-policy">
        <nav>
          <div>
            <ul>
              <li>
                <select name="" id="">
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                  <option value="12">12</option>
                  <option value="14">14</option>
                </select>
              </li>
            </ul>
          </div>
          <div>
            <ul>
              <li id="bold" onClick={() => handlerPolicy('bold')}>B</li>
              <li id="italic" onClick={() => handlerPolicy('italic')}>I</li>
              <li id="underline" onClick={() => handlerPolicy('underline')}>U</li>
            </ul>
            <ul>
              <li id="cleft" onClick={() => handlerPolicy('cleft')}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 10H16M3 14H21M3 18H16M3 6H21" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </li>
              <li id="ccenter" onClick={() => handlerPolicy('ccenter')}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6H21M3 14H21M17 10H7M17 18H7" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </li>
              <li id="cright" onClick={() => handlerPolicy('cright')}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 10H21M3 14H21M8 18H21M3 6H21" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </li>
              <li id="cright" onClick={() => handlerPolicy('indent')}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 5H21M10 10H21M10 14H21M3 19H21M3 9L6 12L3 15" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div id="iframe">
        <iframe ref={iframeRef}></iframe>
      </div>
    </div>
  </>
}