import { screen } from '@testing-library/react'
import { FormTestMocks } from '../../tests/Form.spec.mocks'
import { FormTestUtils } from '../../tests/Form.spec.utils'
import { Test, Accessor } from '../../../Test'

const { Set, FORM_LABEL } = FormTestUtils
const { iconOptions } = FormTestMocks

describe('SearchInput', () => {
    it('should render with placeholder', () => {
        Set.searchInput()
        expect(screen.getByPlaceholderText('Select an option')).toBeInTheDocument()
    })

    it('should show dropdown when typing', async () => {
        Set.searchInput()
        const form = Test.Form(FORM_LABEL)
        const search = form.Search('Option')
        await Accessor.user.type(screen.getByPlaceholderText('Select an option'), 'a')
        expect(search.Get.dropdown()).toBeInTheDocument()
    })

    it('should filter options based on input', async () => {
        Set.searchInput()
        const form = Test.Form(FORM_LABEL)
        await Accessor.user.type(screen.getByPlaceholderText('Select an option'), 'ban')
        expect(form.Get.byText(/banana/i)).toBeInTheDocument()
        expect(screen.queryByText(/cherry/i)).not.toBeInTheDocument()
    })

    it('should show "No match in selection" when no options match', async () => {
        Set.searchInput()
        const form = Test.Form(FORM_LABEL)
        await Accessor.user.type(screen.getByPlaceholderText('Select an option'), 'xyz')
        expect(form.Get.byText('No match in selection')).toBeInTheDocument()
    })

    it('should call onSelect when an option is clicked', async () => {
        const onSelectSpy = vi.fn()
        Set.searchInput({ onSelectSpy })
        const form = Test.Form(FORM_LABEL)
        const search = form.Search('Option')
        await Accessor.user.type(screen.getByPlaceholderText('Select an option'), 'app')
        await Accessor.user.click(search.Get.byText(/apple/i))
        expect(onSelectSpy).toHaveBeenCalledWith(
            expect.objectContaining({ label: 'Apple', value: 'apple' }),
        )
    })

    it('should close dropdown after selecting an option', async () => {
        Set.searchInput()
        const form = Test.Form(FORM_LABEL)
        const search = form.Search('Option')
        await Accessor.user.type(screen.getByPlaceholderText('Select an option'), 'a')
        await Accessor.user.click(search.Get.byText(/apple/i))
        expect(search.Has.dropdown()).toBe(false)
    })

    it('should close dropdown when clicking outside', async () => {
        Set.searchInput()
        const form = Test.Form(FORM_LABEL)
        const search = form.Search('Option')
        await Accessor.user.type(screen.getByPlaceholderText('Select an option'), 'a')
        expect(search.Get.dropdown()).toBeInTheDocument()
        await Accessor.user.click(document.body)
        expect(search.Has.dropdown()).toBe(false)
    })

    it('should toggle dropdown with arrow button icon', async () => {
        Set.searchInput({ buttonIcon: 'arrow' })
        const form = Test.Form(FORM_LABEL)
        const search = form.Search('Option')
        await search.Do.clickIcon()
        expect(search.Get.dropdown()).toBeInTheDocument()
        await search.Do.clickIcon()
        expect(search.Has.dropdown()).toBe(false)
    })

    it('should render option icons when provided', async () => {
        Set.searchInput({ options: iconOptions })
        const form = Test.Form(FORM_LABEL)
        await Accessor.user.type(screen.getByPlaceholderText('Select an option'), 'h')
        expect(form.Get.byTestId('icon-home')).toBeInTheDocument()
    })

    it('should highlight matching text when highlightMatch is true', async () => {
        Set.searchInput({ highlightMatch: true })
        const form = Test.Form(FORM_LABEL)
        const search = form.Search('Option')
        await Accessor.user.type(screen.getByPlaceholderText('Select an option'), 'app')
        const highlight = search.Get.highlight()
        expect(highlight).toBeInTheDocument()
        expect(highlight?.textContent).toBe('app')
    })

    it('should show all options when input is empty and dropdown is opened', async () => {
        Set.searchInput({ buttonIcon: 'arrow' })
        const form = Test.Form(FORM_LABEL)
        const search = form.Search('Option')
        await search.Do.clickIcon()
        expect(search.Get.options()).toHaveLength(3)
    })
})
