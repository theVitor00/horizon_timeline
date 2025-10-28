class ModalComponent extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        const template = document.createElement("template");
        template.innerHTML = `
            <style>
                .modal-container {
                    background-color: transparent;
                    width: 500px;
                    height: 60px;
                    margin: auto;

                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    justify-content: center;
                }

                input {
                    width: 450px;
                    height: 40px;
                    border-radius: 30px;
                    border: none;
                    padding: 0 10 px;
                }
            </style>

            <div class="modal-container">
                <div class="search-area">
                    <input type="text" placeholder="Search..." id="searchTems">
                    <button>Go</button>
                </div>
            </div>
        `;

        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
}

customElements.define("modal-component", ModalComponent);