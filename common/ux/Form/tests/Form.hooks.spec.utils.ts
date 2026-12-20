const makeInput = (text: string) => {
    const input = document.createElement('input')
    input.value = text
    return input
}

export const FormHooksTestUtils = { makeInput }
