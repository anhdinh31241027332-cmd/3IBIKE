export function generateQRCode(amount: number, description: string): string {
    const bankId = "MB";
    const accountNo = "0393167129";
    const accountName = "LUONG NGOC THUAN";
    const template = "compact2";

    return `https://img.vietqr.io/image/${bankId}-${accountNo}-${template}.png?amount=${amount}&addInfo=${encodeURIComponent(description)}&accountName=${encodeURIComponent(accountName)}`;
}

export function openBankApp(amount: number, description: string): void {
    const deeplink = `https://mbbank.com.vn/transfer?account=0393167129&amount=${amount}&message=${encodeURIComponent(description)}`;
    window.open(deeplink, "_blank");
}