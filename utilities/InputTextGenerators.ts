export class InputTextGenerators {

    /**
       * This is a string generator that will create date string in dd/mm/yyyy, based on today's date
       *
       * @param daysToAdd - days to add or subtract to today's date
       *
       */
    public static addDaysToDate(daysToAdd: number): string {
        const today = new Date();
        const resultDate = new Date(today);
        resultDate.setDate(today.getDate() + daysToAdd);

        const day = resultDate.getDate().toString().padStart(2, '0');
        const month = (resultDate.getMonth() + 1).toString().padStart(2, '0'); // Months are zero-based
        const year = resultDate.getFullYear();

        return `${day}/${month}/${year}`;
    }
    //_________________________________________________________________________________________________
    /**
       * This is a random string generator
       *
       *
       */
    public static timeStamp() {
        return new Date().getTime().toString(16);
    }
    //_________________________________________________________________________________________________    
    /**
       * This will generate random real number (with 0 decimal point), within given range 
       *
       * @param min - Range start 
       * @param max - Range end 
       *
       */
    public static generateRandomIntegerAsNumber(min: number, max: number) {
        const randomNumber: number = Math.floor(Math.random() * (max - min + 1)) + min;
        return randomNumber;
    }
    //_________________________________________________________________________________________________
    /**
       * This will generate 8 digit random real number (with 0 decimal point)
       *
       *
       */
    public static generateRandom8DigitIntegerAsNumber() {
        return this.generateRandomIntegerAsNumber(10000000, 99999999);
    }
    //_________________________________________________________________________________________________
    /**
       * This will generate 8 digit Euro currency string 
       *
       *
       */
    public static generateRandom8DigitCurrencyAsString() {
        const amountInPounds: number = this.generateRandom8DigitIntegerAsNumber();
        const formatter = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'EUR',
        });
        const formattedAmount: string = formatter.format(amountInPounds);
        return formattedAmount;
    }
    //_________________________________________________________________________________________________-
    /**
       * This will generate 8 digit Euro currency string 
       *
       *
       */
    public static generateRandomPercentAsString() {
        const randomNumber = Math.random() * 100;
        const formattedNumber = randomNumber.toFixed(2);
        return formattedNumber;
    }
    //_________________________________________________________________________________________________

    public static getCurrentDate() {
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based
        const year = String(today.getFullYear());
        const formattedDate = `${day}/${month}/${year}`;
        console.log("Formatted Date: " + formattedDate);
        return formattedDate;
    }

    public static getCurrentYear() {
        const today = new Date();
        const year = String(today.getFullYear());
        console.log("Current Year: " + year);
        return year;
    }
    public static getCurrentMonth() {
        const today = new Date();
        const monthNames = [
            'January','February','March','April','May','June',
            'July','August','September','October','November','December'
        ];
        const monthName = monthNames[today.getMonth()]; // getMonth is zero-based
        console.log("Current Month: " + monthName);
        return monthName;
    }
}



