import{o as s,j as o}from"./authentication-3EDl4c-5.js";import"./bootstrap.esm-82v6EwEu.js";function r(){}document.addEventListener("DOMContentLoaded",r);const i="/assets/timecapsulelogo-h-WYuPyw.png";class l extends HTMLElement{constructor(){super(),this.renderNavbar(),this.renderAuthControls()}renderNavbar(){const t=window.location.pathname,n=[{text:"Create a Capsule",href:"/box-creation.html"},{text:"Created/Sent Capsules",href:"/myletter.html"},{text:"Recieved Capsules",href:"/recievedletter.html"}].map(e=>`
                <li class="nav-item">
                    <a class="nav-link${t===e.href||t.endsWith(e.href)?" active":""}" href="${e.href}">${e.text}</a>
                </li>
            `).join("");this.innerHTML=`
            <nav class="navbar navbar-expand-lg navbar-light">
                <div class="container-fluid">
                    <div class="navbar-brand">
                        <img
                            class="brand-logo"
                            src="${i}"
                            alt="Time Capsule Logo"/>
                    </div>
                    <button
                        class="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto">
                            ${n}
                        </ul>
                        <div id="authControls" class="d-flex"></div>
                    </div>
                </div>
            </nav>
        `}renderAuthControls(){const t=this.querySelector("#authControls");t.innerHTML=`
            <div class="btn btn-outline-light"
                 style="visibility: hidden; min-width: 80px;">
                Log out
            </div>
        `,s(a=>{a&&(t.innerHTML=`
                    <button
                        class="btn btn-outline-dark"
                        id="signOutBtn"
                        type="button"
                        style="min-width: 80px;">
                        Log Out
                    </button>
                `,t.querySelector("#signOutBtn").addEventListener("click",o))})}}customElements.define("site-navbar",l);
