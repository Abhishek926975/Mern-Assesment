const apiUrl = '/api/students';
const studentRows = document.getElementById('studentRows');
const message = document.getElementById('message');
const totalCount = document.getElementById('totalCount');
const loadAllButton = document.getElementById('loadAllButton');
const filterButtons = document.querySelectorAll('.filter-button');

// Get student data from the backend and put it in the table.
async function loadStudents(filter) {
  let url = apiUrl;

  if (filter === 'active' || filter === 'inactive') {
    url = apiUrl + '/' + filter;
  }

  message.textContent = 'Loading students...';
  message.className = '';
  loadAllButton.disabled = true;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('The server could not load students.');
    }

    const students = await response.json();
    studentRows.innerHTML = '';

    if (students.length === 0) {
      studentRows.innerHTML = '<tr><td colspan="4">No students found.</td></tr>';
    }

    students.forEach(function (student) {
      const row = document.createElement('tr');
      row.innerHTML = '<td>' + student.id + '</td>' +
        '<td>' + student.name + '</td>' +
        '<td>' + student.course + '</td>' +
        '<td>' + student.status + '</td>';
      studentRows.appendChild(row);
    });

    message.textContent = 'Showing ' + students.length + ' student(s).';
  } catch (error) {
    message.textContent = 'Could not load students. Make sure the server is running.';
    message.className = 'error';
    studentRows.innerHTML = '<tr><td colspan="4">Please try again.</td></tr>';
  } finally {
    loadAllButton.disabled = false;
  }
}

// Show the total count even when the table is filtered.
async function loadTotalCount() {
  try {
    const response = await fetch(apiUrl + '/count');
    const data = await response.json();
    totalCount.textContent = data.count;
  } catch (error) {
    totalCount.textContent = 'Could not load';
  }
}

loadAllButton.addEventListener('click', function () {
  loadStudents('all');
});

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    loadStudents(button.dataset.filter);
  });
});

loadTotalCount();
