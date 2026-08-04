function isPalindrome(s: string): boolean {
    const n = s.length;
    let left: number = 0;
    let right: number = n-1;

    const isValidChar = (char) : boolean => (/^[a-zA-Z0-9]/.test(char))

    while(left<right) {
        while (left < right && !isValidChar(s[left])) left++;
        while (left < right && !isValidChar(s[right])) right--;
        if (s[left].toLowerCase() !== s[right].toLowerCase()){
            return false;
        }
        left++;
        right--;    
    }
    return true;
};