import { message } from "antd";

const downloadFile = (landingPageCode) => {
    console.log("run");
    const blob = new Blob([landingPageCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `downloaded.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    message.success('Landing page downloaded!');
};

export { downloadFile };