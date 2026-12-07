let issueTitle = document.getElementById('issueTitle');
let priority = document.getElementById('priority');
let high = document.getElementById('high');
let medium = document.getElementById('medium');
let low = document.getElementById('low');
let issueStatus = document.getElementById('issueStatus');
let open = document.getElementById('open');
let close = document.getElementById('close');
let submit = document.getElementById('submit');

// create
let dataIss;
if (localStorage.issue != null) {
    dataIss = JSON.parse(localStorage.issue);
}
else {
    dataIss = [];
}

submit.onclick = function() {
    let newIss = {
        issueTitle: issueTitle.value,
        priority: high.checked ? 'High' : (medium.checked ? 'Medium' : 'Low'),
        issueStatus: open.checked ? 'Open' : 'Close'
    }

    if (issueTitle.value != '' && (high.checked || medium.checked || low.checked) && (open.checked || close.checked)) {
        dataIss.push(newIss);
        clearData();
    }

    // save localstorage
    localStorage.setItem ('issue' , JSON.stringify(dataIss));
    showData();
}
showData();

// clear data
function clearData() {
    issueTitle.value = '';
    high.checked = false;
    medium.checked = false;
    low.checked = false;
    open.checked = false;
    close.checked = false;
}

// show Data 
function showData() {
    let table = '';
    for (let i = 0; i < dataIss.length ; i++) {
        table += `
        <tr>
            <td class="fs-5 ps-3">${i + 1}</td>
            <td class="fs-5 ps-4">${dataIss[i].issueTitle}</td>
            <td class="fs-5 ps-4">${dataIss[i].priority}</td>
            <td class="fs-5 ps-4">${dataIss[i].issueStatus}</td>
            <td class="fs-5 ps-4"><button onclick = "deletData(${i})" type="button" class="btn btn-danger btn-sm">Delete</button></td>
        </tr>
        `
    }
    document.getElementById('tbody').innerHTML = table;
}

// delete
function deletData(i) {
    dataIss.splice(i , 1);
    localStorage.issue = JSON.stringify(dataIss);
    showData();
}

// Open Status
function openStatus() {
    let table = ''
    for (let i = 0 ; i < dataIss.length ; i++) {
        if (dataIss[i].issueStatus === 'Open') {
            table += `
            <tr>
                <td class="fs-5 ps-3">${i + 1}</td>
                <td class="fs-5 ps-4">${dataIss[i].issueTitle}</td>
                <td class="fs-5 ps-4">${dataIss[i].priority}</td>
                <td class="fs-5 ps-4">${dataIss[i].issueStatus}</td>
                <td class="fs-5 ps-4"><button onclick = "deletData(${i})" type="button" class="btn btn-danger btn-sm">Delete</button></td>
            </tr>
        `
        }
        document.getElementById('tbody').innerHTML = table;
    }
}

// close Status
function closeStatus() {
        let table = ''
    for (let i = 0 ; i < dataIss.length ; i++) {
        if (dataIss[i].issueStatus === 'Close') {
            table += `
            <tr>
                <td class="fs-5 ps-3">${i + 1}</td>
                <td class="fs-5 ps-4">${dataIss[i].issueTitle}</td>
                <td class="fs-5 ps-4">${dataIss[i].priority}</td>
                <td class="fs-5 ps-4">${dataIss[i].issueStatus}</td>
                <td class="fs-5 ps-4"><button onclick = "deletData(${i})" type="button" class="btn btn-danger btn-sm">Delete</button></td>
            </tr>
        `
        }
        document.getElementById('tbody').innerHTML = table;
    }
}

// sort Data
function sortData() {
    dataIss.sort(function(a , b) {
        let priorityOrder = {'High' : 1 , 'Medium' : 2 , 'Low' : 3};
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
    localStorage.setItem ('issue' , JSON.stringify(dataIss));
    showData();
}