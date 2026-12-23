let customersList = document.querySelector(".customers-list")
let userAdd = document.querySelector("#userAdd")
let usernameInput = document.querySelector("#usernameInput")
let telephoneInput = document.querySelector("#telephoneInput")

let clientId = document.querySelector("#clientId")
let userHeader = document.querySelector("#userHeader")

let ordersList = document.querySelector(".orders-list")
let foodsForm = document.querySelector("#foodsForm")
let foodsSelect = document.querySelector("#foodsSelect")
let foodsCount = document.querySelector("#foodsCount")

let selectedUserId = null

async function renderUsers() {
    let res = await axios.get("https://look-1-hm89.onrender.com/users")

    let users = res.data.data

    customersList.innerHTML = ""

    for (const user of users) {
        customersList.innerHTML += `
            <li class="customer-item" data-id="${user.userId}">
                <span class="customer-name">${user.username}</span>
                <a class="customer-phone" href="tel:${user.telephone}">
                    ${user.telephone}
                </a>
            </li>
        `
    }

    if (users.length > 0) {
        let user = users.find(item => item.userId === selectedUserId)

        if (!user) {
            user = users[0]
        }

        selectedUserId = user.userId
        clientId.textContent = user.userId
        userHeader.textContent = user.username

        renderOrders()
    } else {
        selectedUserId = null
        clientId.textContent = ""
        userHeader.textContent = ""
        ordersList.innerHTML = ""
    }
}

customersList.addEventListener("click", (e) => {
    let item = e.target.closest(".customer-item")

    if (!item) return

    selectedUserId = Number(item.dataset.id)

    clientId.textContent = selectedUserId
    userHeader.textContent = item.querySelector(".customer-name").textContent

    renderOrders()
})

userAdd.addEventListener("submit", async (e) => {
    e.preventDefault()

    try {
        let res = await axios.post("https://look-1-hm89.onrender.com/users", {
            username: usernameInput.value,
            telephone: telephoneInput.value
        })

        userAdd.reset()

        selectedUserId = res.data.data.userId

        renderUsers()

    } catch (error) {
        alert(error.response?.data?.message || "Xatolik yuz berdi")
    }
})

async function renderFoods() {
    let res = await axios.get("https://look-1-hm89.onrender.com/foods")

    let foods = res.data.data

    foodsSelect.innerHTML = ""

    for (const food of foods) {
        foodsSelect.innerHTML += `
            <option value="${food.foodId}">
                ${food.food_name}
            </option>
        `
    }
}

async function renderOrders() {
    if (!selectedUserId) return

    let res = await axios.get("https://look-1-hm89.onrender.com/orders/" + selectedUserId)

    let orders = res.data.data

    ordersList.innerHTML = ""

    for (const order of orders) {
        for (const food of order.foods) {
            ordersList.innerHTML += `
                <li class="order-item">
                    <img src="https://look-1-hm89.onrender.com${food.food_img}">
                    <div>
                        <span class="order-name">${food.food_name}</span>
                        <span class="order-count">${order.count}</span>
                    </div>
                </li>
            `
        }
    }
}

foodsForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    if (!selectedUserId) {
        alert("Avval mijozni tanlang")
        return
    }

    try {
        await axios.post("https://look-1-hm89.onrender.com/orders", {
            userId: selectedUserId,
            foodId: Number(foodsSelect.value),
            count: Number(foodsCount.value)
        })

        foodsForm.reset()

        renderOrders()

    } catch (error) {
        alert("Buyurtma qo'shishda xatolik")
    }
})

async function start() {
    await renderFoods()
    await renderUsers()
}

start()
