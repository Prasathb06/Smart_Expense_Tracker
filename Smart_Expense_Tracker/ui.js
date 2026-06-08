const expenseTable = document.getElementById("expenseTable")

export const renderExpenses = (expenses, onEdit, onDelete) => {

    expenseTable.innerHTML = ""

    if (expenses.length === 0) {
        expenseTable.innerHTML = `
        <tr>
           <td colspan="5" class="empty">No Expenses Found</td>
          </tr>
           `
        return
    }

    expenses.forEach(expense => {        // this is helps in rendering the data one by one

        const row = document.createElement("tr")

        row.innerHTML = `
        <td>${expense.title}</td>
        <td>₹${expense.amount}</td>
        <td>${expense.category}</td>
        <td class="date">${dayjs(expense.date).format("DD/MM/YYYY")}</td>
      <td class="btns">
       <button class="edit-btn" data-id="${expense.id}"><i class="bi bi-pen"></i></button>
      <button class="delete-btn" data-id="${expense.id}"><i class="bi bi-trash"></i></button>
       </td>
        `


        if (expense.type === "income") {                   // i have written this condition to highlight the income
            row.querySelectorAll("td").forEach(td => {
                td.style.backgroundColor = "#0da05c"
                td.style.color = "#FFFFFF"
            })
        }
        row.querySelector(".edit-btn").addEventListener('click', () => {
            onEdit(expense)      // when i click the edit button calls the onedit function
        })

        row.querySelector(".delete-btn").addEventListener('click', () => {
            onDelete(expense.id)
        })


        expenseTable.appendChild(row)

    })

}

export const validateForm = (title, amount, date) => {


    let isValid = true


    document.getElementById("titleError").textContent = ""
    document.getElementById("amountError").textContent = ""
    document.getElementById("dateError").textContent = ""

    if (!title.trim()) {
        document.getElementById("titleError").textContent = "Title required"
        isValid = false
    }

    if (!amount) {
        document.getElementById("amountError").textContent = "Amount required"
        isValid = false
    }
    else if (Number(amount) <= 0) {
        document.getElementById("amountError").textContent = "Enter valid amount"
        isValid = false
    }

    if (!date) {
        document.getElementById("dateError").textContent = "Date required"
        isValid = false
    }

    return isValid

}

export const showToast = (message, type = "success") => {

    const toast = document.getElementById("toast")

    const div = document.createElement("div")

    div.className = `toast-message toast-${type}`
    div.textContent = message

    toast.appendChild(div)

    setTimeout(() => {
        div.classList.add("show")
    }, 100)


    setTimeout(() => {
        div.classList.remove("show")

        setTimeout(() => {
            div.remove()
        }, 400)

    }, 1000)

}

export const showConfirm = () => {

    return new Promise((resolve) => {   // the user click either yse or no so we need to wait for that so I am using promises

        const modal = document.getElementById("confirmModal")

        modal.classList.add("show")

        document.getElementById("confirmYes").onclick = () => {
            modal.classList.remove("show")
            resolve(true)
        }

        document.getElementById("confirmNo").onclick = () => {
            modal.classList.remove("show")
            resolve(false)
        }

    })

}

export const updateAnalytics = (expenses = []) => {

    if (!Array.isArray(expenses)) return

    let totalIncome = 0
    let totalExpenses = 0
    let categoryTotals = {}

    expenses.forEach(exp => {

        const amount = Number(exp.amount)

        if (exp.type === "income") {
            totalIncome += amount
        } else {
            totalExpenses += amount

            if (categoryTotals[exp.category] === undefined) {
                categoryTotals[exp.category] = 0
            }

            categoryTotals[exp.category] += amount
        }
    })

    const balance = totalIncome - totalExpenses

    document.getElementById('balance').textContent = `₹${balance}`
    document.getElementById('totalIncome').textContent = `₹${totalIncome}`
    document.getElementById('totalExpense').textContent = `₹${totalExpenses}`
    document.getElementById('foodTotal').textContent = `₹${categoryTotals['Food'] || 0}`
    document.getElementById('travelTotal').textContent = `₹${categoryTotals['Travel'] || 0}`
    document.getElementById('shoppingTotal').textContent = `₹${categoryTotals['Shopping'] || 0}`

    let highestCategory = "Income"
    let highestAmount = 0

    for (let category in categoryTotals) {
        if (categoryTotals[category] > highestAmount) {
            highestAmount = categoryTotals[category]
            highestCategory = category
        }
    }

    document.getElementById('highestCategory').textContent = highestCategory
}

export const showAlert = (message) => {

    const modal = document.getElementById("alertModal")
    const msg = document.getElementById("alertMessage")
    const btn = document.getElementById("alertOk")

    msg.textContent = message

    modal.classList.add("show")

    btn.onclick = () => {
        modal.classList.remove("show")
    }

}

export const clearForm = () => {

    document.getElementById("expenseForm").reset()

}


export const showLoader = () => {
    document.getElementById('Loader').style.display = "flex"
}

export const hideLoader = () => {
    document.getElementById('Loader').style.display = 'none'
}