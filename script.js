$(document).ready(function() {
    let employees = [
        "Alice Dupont", 
        "Bob Martin", 
        "Claire Dubois", 
        "David Moreau"
    ];

    const normalTime = "09:00"; 
    const $employeeList = $('#employeeList');
        function checkStatus(arrivalTime) {
        if (arrivalTime > normalTime) {
            return {
                message: `Tu es en retard (Arrivée: ${arrivalTime})`,
                color: 'red'
            };
        } else {
            return {
                message: `Tu es à l'heure ! (Arrivée: ${arrivalTime})`,
                color: 'green'
            };
        }
    }
    function appendEmployeeToDOM(name, arrivalTime = null) {
        const $li = $('<li>')
            .addClass('employee-item')
            .attr('data-name', name);
        
        const $nameSpan = $('<span>')
            .addClass('name')
            .text(name);
                const $arrivalSection = $('<div>').addClass('action-section arrival-section');
        const $arrivalTimeInput = $('<input>')
            .attr({
                type: 'time',
                value: arrivalTime || '09:00',
                class: 'arrival-time-input'
            });
        const $arriveBtn = $('<button>')
            .addClass('arrive-btn')
            .text('Arriver');
                const $departureSection = $('<div>')
            .addClass('action-section departure-section')
            .hide();
        const $departureTimeInput = $('<input>')
            .attr({
                type: 'time',
                class: 'departure-time-input'
            });
        const $departBtn = $('<button>')
            .addClass('depart-btn')
            .text('Partir');
        const $statusMessage = $('<span>').addClass('status-message');
        if (arrivalTime) {
            const status = checkStatus(arrivalTime);
            $statusMessage.text(status.message).css('color', status.color);
            $arrivalSection.hide(); 
            $departureSection.show(); 
                    const now = new Date();
            const currentHour = String(now.getHours()).padStart(2, '0');
            const currentMinute = String(now.getMinutes()).padStart(2, '0');
            $departureTimeInput.val(`${currentHour}:${currentMinute}`);

        } else {
            $statusMessage.text("En attente d'arrivée").css('color', 'gray');
            $arrivalSection.show(); 
            $departureSection.hide();
        }
        $arrivalSection.append($arrivalTimeInput, $arriveBtn);
        $departureSection.append($departureTimeInput, $departBtn);
        
        $li.append($nameSpan, $statusMessage, $arrivalSection, $departureSection);
        $employeeList.append($li);
    }
        function renderInitialEmployees() {
        employees.forEach(name => {
            appendEmployeeToDOM(name, null); 
        });
    }
    $('#addEmployeeAndArriveBtn').on('click', function() {
        const firstName = $('#newFirstName').val().trim();
        const lastName = $('#newLastName').val().trim();
        const arrivalTime = $('#newArrivalTime').val(); 
        
        if (firstName === "" || lastName === "" || arrivalTime === "") {
            alert("Veuillez remplir le prénom, le nom et l'heure d'arrivée.");
            return;
        }

        const fullName = `${firstName} ${lastName}`;
                if ($employeeList.find(`[data-name="${fullName}"]`).length > 0) {
            alert(`${fullName} est déjà enregistré(e) et présent(e).`);
            return;
        }
        employees.push(fullName);
        appendEmployeeToDOM(fullName, arrivalTime); 
        $('#newFirstName').val('');
        $('#newLastName').val('');
        
        alert(`${fullName} a été ajouté et est arrivé(e) à ${arrivalTime} !`);
    });
    $employeeList.on('click', '.arrive-btn', function() {
        const $li = $(this).closest('.employee-item');
        const $input = $li.find('.arrival-time-input');
        const arrivalTime = $input.val();
        const $status = $li.find('.status-message');

        if (!arrivalTime) {
            alert("Veuillez choisir une heure d'arrivée.");
            return;
        }

        const status = checkStatus(arrivalTime);
        $status.text(status.message).css('color', status.color);

        $li.find('.arrival-section').hide();
        $li.find('.departure-section').show();
        const now = new Date();
        const currentHour = String(now.getHours()).padStart(2, '0');
        const currentMinute = String(now.getMinutes()).padStart(2, '0');
        $li.find('.departure-time-input').val(`${currentHour}:${currentMinute}`);
    });
    $employeeList.on('click', '.depart-btn', function() {
        const $li = $(this).closest('.employee-item');
        const employeeName = $li.attr('data-name');
        const departureTime = $li.find('.departure-time-input').val();
        
        $li.fadeOut(500, function() {
            $(this).remove();
            console.log(`${employeeName} est parti à ${departureTime} et a été retiré de la liste.`);
            
            employees = employees.filter(name => name !== employeeName);
            if ($employeeList.children().length === 0) {
                $employeeList.html('<p style="text-align: center; color: #777;">Tous les employés sont partis pour aujourd\'hui.</p>');
            }
        });
    });

    renderInitialEmployees();
});