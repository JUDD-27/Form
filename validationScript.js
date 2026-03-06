    // JavaScript code for form validation
	// Prevent form from submitting

      // Retrieve the input field value

      // Regular expression pattern for alphanumeric input

      // Check if the input value matches the pattern

        // Valid input: display confirmation and submit the form

        // Invalid input: display error message


        let inputField = document.getElementById('inputField');
        let inputValue = inputField.value;
        let pattern = /^[a-zA-Z0-9]+$/;

        if (!pattern.test(inputValue)) {
            alert('Invalid input. Please enter only alphanumeric characters.');
        } else {
            alert('Input is valid. Form will be submitted.');
            
        }   
