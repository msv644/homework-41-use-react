export default function returnPromise() {
    return new Promise((resolve) => {
    setTimeout(() => (
        resolve('Hello You')
    ), 2000)
})
}

