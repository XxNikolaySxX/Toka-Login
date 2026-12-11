Vue.createApp({
    data() {
        return {
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
            termsAccepted: false,
            message: '',
        }
    },
    methods: {
        test() {
            console.log('Test button clicked');
        },

        async signup() {
            console.log('Signing up with:', this.username, this.email, this.password);

            this.checkFieldsFilled()

            if (this.checkTermsAccepted() && this.checkPasswordMatch() && this.checkFieldsFilled()) {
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
        },
        checkTermsAccepted() {
            if (!this.termsAccepted) {
                this.message = 'You must agree to the terms and conditions.';
                return false;
            }
            return true;
        },

        checkFieldsFilled() {
            if (!this.username) {
                this.message = 'Please enter a username';
                return false;
            }
            if (!this.email) {
                this.message = 'Please enter your email';
                return false;
            }
            if (!this.password) {
                this.message = 'Please enter a password';
                return false;
            }
            if (!this.confirmPassword){
                this.message = 'Please confirm your password';
                return false;
            }
            return true;
        }
    }
}).mount('#signupForm')
