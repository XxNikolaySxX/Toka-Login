Vue.createApp({
    data() {
        return {
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
            message: '',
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
                if (result.success) {
                    this.message = 'Signup successful!';
                } else {
                    this.message = 'An error occurred during signup.';
                }
            }
        },
        checkPasswordMatch() {
            if (this.password !== this.confirmPassword) {
                this.message = 'Passwords do not match!';
                return false;
            }
            return true;
        }
    }
}).mount('#signupForm')
