Vue.createApp({
    data() {
        return {
            username: '',
            email: '',
            password: '',
            confirmPassword: ''
        }
    },
    methods: {
        test() {
            console.log('Test button clicked');
        },

        async signup() {
            console.log('Signing up with:', this.username, this.email, this.password);
            if (this.checkPasswordMatch()) {
                const response = await fetch('/api/signup', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        username: this.username,
                        email: this.email,
                        password: this.password,
                    })
                });
                const result = await response.json();
                console.log('Signup result:', result);
            }
        },
        checkPasswordMatch() {
            if (this.password !== this.confirmPassword) {
                alert('Passwords do not match!');
                return false;
            }
            return true;
        }
    }
}).mount('body')
