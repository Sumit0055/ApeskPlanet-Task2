function showSection(id) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'))
    document.getElementById(id).classList.add('active')
}

// Contact Form 

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('fullName').value.trim()
    var email = document.getElementById('email').value.trim()
    var phone = document.getElementById('phone').value.trim()


    if (!name || !email || !phone) {
        Swal.fire('Error', 'All field are required!', 'error')
        return;
    }

    var emailRegex = /^[^\+s@]+@[^\s@]+\.[^\s@]=$/;
    if (!emailRegex.test(email)) {
        Swal.fire('Invalid Email', 'Please Enter a Valid email address.', 'warning')
        return;
    }

    Swal.fire('Success!', 'Your Form has been Submited!', 'success')
    this.reset()

})

// Add task

function addTask() {
    var taskInput = document.getElementById('taskInput')
    var task = taskInput.value.trim()
    if (!task) {
        return
    }

    var li = document.createElement('li')
    li.textContent = task

    var btn = document.createElement('button')
    btn.textContent = '❌'
    btn.onclick = () => li.remove()

    li.appendChild(btn)
    document.getElementById('taskList').appendChild(li)
    taskInput.value = ''
}

// Add Image

function addImage() {
    var url = document.getElementById('imageUrl').value.trim()
    if (!url) {
        return;
    }
    var img = document.createElement('img')
    img.src = url;
    img.alt = "User Image"
    img.onClick = () => img.remove()

    document.getElementById('imageList').appendChild(img)
    document.getElementById('imageUrl').value = ''

}

