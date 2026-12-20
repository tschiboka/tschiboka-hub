import type { DemoForm } from './Forms.types'

export const FormsDefaults = {
    defaults: {
        name: '',
        email: '',
        password: '',
        age: '',
        dob: '',
        dobNative: '',
        bio: '',
        description: '',
        role: 'user',
        hasParent: false,
        terms: false,
        framework: '',
        language: '',
        duration: 0,
        count: 0,
        seats: 0,
        guests: 0,
        features: [],
    } satisfies DemoForm,
}
