var sendbtn;
var usernamelbl;
var chatlbl; 
var messageInput;
var statuslbl;
var chathdr;
var userid;
var cannelid;
var url;
var messageDiv;
var webSocket;

function Init(){
    usernamelbl = document.getElementById('username');
    chatlbl = document.getElementById('username');
    sendbtn = document.getElementById('sendbtn');
    usernamelbl.visible = false;
    sendbtn.disabled = true;
}
function Connect(){
    try{ 
    userId = document.getElementById('user_id');
    messageInput = document.getElementById('messageInput');
    sendbtn = document.getElementById('sendbtn');
    statuslbl = document.getElementById('statuslbl');
    chathdr = document.getElementById('chathdr');
    channelid = document.getElementById('channel_id');
    messageDiv = document.getElementById('messages');
    url = 'ws://localhost:8090?id='+ userId.value + '&channelId=' + channelid.value;
    webSocket = new WebSocket(url);

    webSocket.onopen = function(){
        sendbtn.disabled = false;
        sendbtn.hidden = false;
        messageInput.hidden = false;
        statuslbl.hidden = false;
        chathdr.hidden = false;
        }
    webSocket.onmessage = function(msg){
        messageDiv.innerHTML += "<p>" + msg.data  + "</p>";
}
    webSocket.onclose = function(){
        messageDiv.innerHTML += "<p>Socket status:" + websocketReadyStateArray[webSocket.readyState] + "</p>";
        connectBtn.disabled = false;
        disconnectBtn.disabled = true;
    }


    }
catch(exception){
    statuslbl.textContent= 'SocketSatus: Exception happen, ' + exception;
}
}
function SendMessage(){
    try{
        webSocket.send(messageInput.value); 
    }
    catch(exception){
        statuslbl.textContent= 'SocketSatus: Exception happen, ' + exception;
    }
}    