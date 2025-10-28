import "./modalComponent.js";

class SearchComponent extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        const template = document.createElement("template");
        template.innerHTML = `
            <style>
                svg {
                width: 18px;
                height: 18px;
                fill: currentColor; /* usa a cor do texto */
                }

                .modal {
                    position: fixed;
                    top: 170%;
                    left: calc(50% - 250px);


                    opacity: 0;
                    visibility: hidden;
                    transition: opacity 0.4s ease, visibility 0.4s ease;
                    width: 200px;

                }
                
                .show {
                    opacity: 1;
                    visibility: visible;
                }

                .toggleSearch {
                    border: none;
                    background-color: transparent;
                    font-size: 1.5em;
                    color: white;
                }

                .toggleSearch:hover {
                    transform: scale(1.3);
                    cursor: pointer;
                    color: #F9F9F9;
                }

            
            </style>
           

           <section class="search-btn__container">
                <button class="toggleSearch">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                        <path d="M500.3 443.7l-119.7-119.7c28.4-34.9 45.4-79.4 
                        45.4-127.7C425.9 88.2 337.7 0 229 0S32.1 88.2 
                        32.1 196.3s88.2 196.3 196.9 196.3c48.3 0 92.8-17 
                        127.7-45.4l119.7 119.7c4.5 4.5 10.4 6.7 
                        16.3 6.7s11.8-2.2 16.3-6.7c9-9 9-23.6 
                        0-32.6zM80.1 196.3c0-82.2 66.8-149 
                        148.9-149s148.9 66.8 148.9 149-66.8 149-148.9 
                        149S80.1 278.5 80.1 196.3z"/>
                    </svg>
                </button>

                <div class="modal hide">
                    <modal-component></modal-component>
                </div>
            </section>
        `;

        this.shadowRoot.appendChild(template.content.cloneNode(true));

        
    }
    connectedCallback() {
        const modal = this.shadowRoot.querySelector(".modal");
        const btnSearch = this.shadowRoot.querySelector(".toggleSearch");
        let modalSwitcher = true;

        btnSearch.addEventListener("click", (e) => {
            e.preventDefault();
            this.toggleModal();    
        });
    }

    toggleModal() {
        const modal = this.shadowRoot.querySelector(".modal");
        modal.classList.toggle("hide");
        modal.classList.toggle("show");
    }
}
customElements.define("search-component", SearchComponent);