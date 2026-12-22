import{n as e}from"./Fold.-g835okw.js";var t=e();function n(e){let t=[[]];for(let n of e)typeof n==`string`&&n.includes(`
`)?n.split(`
`).forEach((e,n)=>{n>0&&t.push([]),e&&t[t.length-1].push(e)}):t[t.length-1].push(n);return t}function r({lines:e}){return(0,t.jsx)(t.Fragment,{children:e.map((e,n)=>(0,t.jsx)(`span`,{className:`ln`,children:e.length?e:`​`},n))})}export{n,r as t};