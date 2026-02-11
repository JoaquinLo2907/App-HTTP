import { loadUsersByPage } from "../use-cases/load-users-by-page";

const state = {
    currentPage: 0,
    users: [],
}


const loadNextPage = async() => {
    await loadUsersByPage(state.currentPage + 1)
}

const loadPreviusPage = async () => {
    throw new Error ('No implementado aun')
}

const onUserChanged = () => {
    throw new Error ('No implementado aun')
}

const reloadPage = async () => {
    throw new Error ('No implementado aun')
}

export default {
    state,
    loadNextPage,
    loadPreviusPage,
    onUserChanged,
    reloadPage,

    getUsers: () => [...state.users],
    getCurrentPage: () => state.currentPage,
}