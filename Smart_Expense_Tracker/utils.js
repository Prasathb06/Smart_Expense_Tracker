// export const generateId = () => {
//     return Date.now()      // It is create current timestamp and then create unique id

// }

let currentPage = 1
let itemsPerPage = 3

export const setCurrentPage = (page) => {    // this function update for current page number
    currentPage = page
}

export const setItemsPerPage = (value) => {
    itemsPerPage = value
}

export const getCurrentPage = () => {
    return currentPage
}

export const paginate = (data) => {             // This is used to divide the data into multiple page. 
    const start = (currentPage - 1) * itemsPerPage            //start = (2 - 1) * 3 start = 3
    const end = start + itemsPerPage
    return data.slice(start, end)
}

export const createPagination = (data, renderFn) => {

    const pagination = document.querySelector(".pagination")
    pagination.innerHTML = ""

    const pageCount = Math.ceil(data.length / itemsPerPage) //This counts how many pages there are

    const prev = document.createElement("li")
    prev.className = "page-item"
    prev.innerHTML = `<a class="page-link" href="#">«</a>`

    prev.addEventListener("click", (e) => {
        e.preventDefault()
        if (currentPage > 1) {
            currentPage--
            renderFn()
        }
    })

    pagination.appendChild(prev)


    for (let i = 1; i <= pageCount; i++) {

        const li = document.createElement("li")
        li.className = "page-item"

        if (i === currentPage) {
            li.classList.add("active")
        }

        li.innerHTML = `<a class="page-link" href="#">${i}</a>`

        li.addEventListener("click", (e) => {
            e.preventDefault()
            currentPage = i
            renderFn()
        })

        pagination.appendChild(li)
    }


    const next = document.createElement("li")
    next.className = "page-item"
    next.innerHTML = `<a class="page-link" href="#">»</a>`

    next.addEventListener("click", (e) => {
        e.preventDefault()
        if (currentPage < pageCount) {
            currentPage++
            renderFn()
        }
    })

    pagination.appendChild(next)
}