export function titrInput(titr, height){
    let titrInput = 
        `<input type="text" class="editing-titr" value="${titr}" style="height:${height}px" autofocus />`;

    return titrInput;
}

export function dataInput(data, height){
    let dataInput = 
        `<textarea class="editing-text" style="height:${height}px">${data}</textarea>`;

    return dataInput
}

export function editingButtons(){
    let editingButtons = `
        <p class="confirm-edit">&#x2713</p>
        <p class="cancel-edit">X</p>`;

    return editingButtons
}