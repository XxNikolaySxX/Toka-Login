Vue.createApp({
    data() {
        return {
            username: '',
            password: '',
            email: '',
        }
    },
    methods: {
        async login() {
            console.log('Logging in with:', this.username, this.password);
            const response = await fetch('/api/login', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            console.log('Login result:', result);
        }
}).mount('#loginForm')