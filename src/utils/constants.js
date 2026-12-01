export const BASE_URL = import.meta.env.VITE_API_URL;

export const PRIORITY_NAMES = {
    0: 'Low',
    1: 'Medium',
    2: 'High'
}

export const STATUS_COLUMNS = [
    { id: 0, title: 'Open'},
    { id: 1, title: 'In Progress'},
    { id: 2, title: 'Review'},
]

export const PRIORITY_STYLES = {
    0: 'bg-green-100 border-green-300',
    1: 'bg-orange-100 border-orange-300',
    2: 'bg-red-100 border-red-300'
}