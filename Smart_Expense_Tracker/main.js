import { renderExpenses, validateForm, showToast, showConfirm, clearForm, updateAnalytics, showAlert, hideLoader, showLoader } from "../Task3_Smart_Expenses_Tracker/ui.js"
import { addExpenses, getData, deleteExpense, updateExpense } from "./api.js"
import { paginate, createPagination, setCurrentPage, setItemsPerPage } from "../Task3_Smart_Expenses_Tracker/utils.js"

let expenses = []      // store all expenses 
let editId = null;
let filteredData = []  // stor filter data
const form = document.getElementById('expenseForm')



const renderPage = () => {
    renderExpenses(paginate(filteredData), handleEdit, handleDelete)
    createPagination(filteredData, renderPage)
}


// const init = async () => {
//     expenses = await fetchdata()
//     filteredData = [...expenses]

//     setCurrentPage(1)
//     renderPage()

//     updateAnalytics(expenses)
// }

// init()

const init = async () => {
    try {
        showLoader()
        expenses = await getData() || []
        filteredData = [...expenses]

        setCurrentPage(1)
        renderPage()

        updateAnalytics(expenses)
    } catch (error) {
        showAlert(error.message)
    } finally {
        hideLoader()
    }
}
init()

form.addEventListener('submit', async (e) => {
    e.preventDefault()

    let title = document.getElementById('title').value
    let amount = document.getElementById('amount').value
    let type = document.getElementById('type').value
    let category = document.getElementById('category').value
    let date = document.getElementById('date').value

    if (!validateForm(title, amount, category, date)) {
        return
    }

    let expense = {
        title,
        amount,
        type,
        category,
        date
    }

    const totalIncome = expenses
        .filter(exp => exp.type === "income")
        .reduce((sum, exp) => sum + Number(exp.amount), 0)

    const totalExpense = expenses
        .filter(exp => exp.type === "expense")
        .reduce((sum, exp) => sum + Number(exp.amount), 0)

    const balance = totalIncome - totalExpense

    if (type === "expense" && Number(amount) > balance) {
        showAlert("Insufficient Balance! Cannot add expense")
        return
    }


    const submitBtn = document.getElementById("submitBtn")
    submitBtn.disabled = true

    try {
        showLoader()
        if (editId) {

            await updateExpense(editId, expense)
            expenses = await getData()

            if (expense.type === "income") {
                showToast("Income Updated Successfully")
            } else {
                showToast("Expense Updated Successfully")
            }
            editId = null

        } else {

            await addExpenses(expense)
            expenses = await getData()

            if (expense.type === "income") {
                showToast("Income Added Successfully")
            } else {
                showToast("Expense Added Successfully")
            }
        }

    } catch (error) {
        showAlert(error.message)
    } finally {
        hideLoader()
    }

    submitBtn.disabled = false

    filteredData = [...expenses]
    renderPage()
    updateAnalytics(expenses)

    clearForm()
    document.getElementById('submitBtn').textContent = "Add Expenses"
    document.getElementById('cancelBtn').style.display = 'none'

})




const handleDelete = async (id) => {

    const confirm = await showConfirm()
    if (!confirm) return
    try {
        showLoader()
        await deleteExpense(id)

        expenses = await getData()
        filteredData = [...expenses]

        renderPage()
        updateAnalytics(expenses)

        showToast("Expense Deleted")
    } catch (error) {
        showToast(error.message)
    } finally {
        hideLoader()
    }
}




const handleEdit = (expense) => {

    document.getElementById('title').value = expense.title
    document.getElementById('amount').value = expense.amount
    document.getElementById('type').value = expense.type
    document.getElementById('category').value = expense.category
    document.getElementById('date').value = expense.date

    editId = expense.id
    document.getElementById('submitBtn').textContent = "Save Expenses"
    document.getElementById('cancelBtn').style.display = 'inline-block'
}


const handleCancel = () => {
    editId = null;

    document.getElementById('expenseForm').reset()
    document.getElementById('submitBtn').textContent = "Add Expenses"
    document.getElementById('cancelBtn').style.display = 'none'

}

document.getElementById("cancelBtn")
    .addEventListener("click", handleCancel)



const itemsPerPageSelect = document.getElementById("itemsPerPage")

itemsPerPageSelect.addEventListener("change", (e) => {
    setItemsPerPage(Number(e.target.value))
    setCurrentPage(1)
    renderPage()
})


let searchInput = document.getElementById('search')
let filterCategory = document.getElementById('filterCategory')
let filterDate = document.getElementById('filterDate')

const handleFilter = () => {

    filteredData = [...expenses]

    const searchValue = searchInput.value.toLowerCase()
    const categoryValue = filterCategory.value
    const dateValue = filterDate.value

    if (searchValue) {
        filteredData = filteredData.filter(exp =>
            exp.category.toLowerCase().includes(searchValue)
        )
    }

    if (categoryValue) {
        filteredData = filteredData.filter(exp =>
            exp.category === categoryValue
        )
    }

    if (dateValue) {
        filteredData = filteredData.filter(exp =>
            exp.date === dateValue
        )
    }
    setCurrentPage(1)
    renderPage()
}

searchInput.addEventListener("input", handleFilter)
filterCategory.addEventListener("change", handleFilter)
filterDate.addEventListener("change", handleFilter)

let clearDate = document.getElementById("clearDate")
let clearSearch = document.getElementById('clearSearch')

searchInput.addEventListener("input", () => {
    clearSearch.style.display = searchInput.value ? "block" : "none"
    handleFilter()
})
filterDate.addEventListener("change", () => {
    clearDate.style.display = filterDate.value ? "block" : "none"
    handleFilter()
})

clearSearch.addEventListener("click", () => {
    searchInput.value = ""
    clearSearch.style.display = "none"
    handleFilter()
})
clearDate.addEventListener("click", () => {
    filterDate.value = ""
    clearDate.style.display = "none"
    handleFilter()
})