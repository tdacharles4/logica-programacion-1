const formEl = document.querySelector("form");
const modal = document.querySelector(".container-modal");

formEl.addEventListener("submit",(event) => {

    event.preventDefault();

    let asc = Object.values(Object.fromEntries([...new FormData(formEl)]));
    let desc = Object.values(Object.fromEntries([...new FormData(formEl)]));

    asc = asc.sort((a, b) => a - b);
    desc = desc.sort((a, b) => b - a);
    const dupes = asc.filter((item, index) => asc.indexOf(item) !== index);

    console.log(asc,desc,dupes);

    const renderModal = async () => {
        modal.innerHTML = '';
        document.querySelectorAll('.modal-backdrop').forEach(backdrop => backdrop.remove());
        const modalInfo = `
            <div class="modal show" tabindex="-1" style="display: block;">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Ordenanza</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <p>Orden ascendente: ${asc}</p>
                            <p>Orden descendente: ${desc}</p>
                            <p>Valores duplicados: ${dupes.length === 0 ? "No hay valores duplicados" : dupes}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        modal.insertAdjacentHTML("afterbegin", modalInfo);
        
        document.querySelectorAll('[data-bs-dismiss="modal"]').forEach(button => {
        button.addEventListener('click', () => {
            modal.innerHTML = '';
            document.querySelectorAll('.modal-backdrop').forEach(backdrop => backdrop.remove());
        });
    });
    };
    renderModal()

    formEl.reset();

})