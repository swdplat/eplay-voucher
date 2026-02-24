/**
 * Bootbox Demos; crude, but effective...
 */
$(function() {
    var demos = {};

    $(document).on("click", "a[data-bb]", function(e) {
        e.preventDefault();
        var type = $(this).data("bb");

        if (typeof demos[type] === 'function') {
            demos[type]();
        }
    });

    // let's namespace the demo methods; it makes them easier
    // to invoke
    demos.alert = function() {
        bootbox.alert("Hello world!");
    };

    demos.alert_callback = function() {
        bootbox.alert("Hello world!", function() {
            Example.show("Hello world callback");
        });
    };

    demos.confirm = function() {
        bootbox.confirm("Are you sure?", function(result) {
            Example.show("Confirm result: "+result);
        });
    };

    demos.alert_button = function() {
        bootbox.alert("This alert has custom button text", "So it does!");
    };

    demos.confirm_buttons = function() {
        bootbox.confirm("This confirm has custom buttons - see?", "No", "Yes!", function(result) {
            if (result) {
                Example.show("Well done!");
            } else {
                Example.show("Oh no - try again!");
            }
        });
    };

    demos.prompt = function() {
        bootbox.prompt("What is your name?", function(result) {
            if (result === null) {
                Example.show("Prompt dismissed");
            } else {
                Example.show("Hi <b>"+result+"</b>");
            }
        });
    };

    demos.prompt_default_value = function(){
        bootbox.prompt({
            title: "What is your real name?",
            value: "makeusabrew",
            callback: function(result) {
                if (result === null) {
                    Example.show("Prompt dismissed");
                } else {
                    Example.show("Hi <b>"+result+"</b>");
                }
            }
        }); 
    };

    demos.dialog = function() {
      bootbox.dialog({
        message: "I am a custom dialog",
        title: "Custom title",
        buttons: {
          success: {
            label: "Success!",
            className: "btn-success",
            callback: function() {
              Example.show("great success");
            }
          },
          danger: {
            label: "Danger!",
            className: "btn-danger",
            callback: function() {
              Example.show("uh oh, look out!");
            }
          },
          main: {
            label: "Click ME!",
            className: "btn-primary",
            callback: function() {
              Example.show("Primary button");
            }
          }
        }
      });
    };

  demos.custom_html = function () {
    bootbox.dialog({
      title: "That html",
      message: '<img src="images/bootstrap_logo.png" width="100px"/><br/> You can also use <b>html</b>'
    });
  };
  
  
  demos.ticket_form = function () {
    bootbox.dialog({
        title: "交易資料",
        message: '<div class="row">  ' +
          '<div class="col-md-12"> ' +
		  '本次訂單編號: EPLAY1234567890 <br /><br />' +
		  '<input name="Submit33" type="button" class="reprint" value="確定購買" /> <br />' +
          '</div>  </div>',
        buttons: {
          success: {
            label: "關閉視窗",
            className: "btn-success",
            closeButton: "true"
          }
        }
      }
    );
  };  

  demos.custom_form = function () {
    bootbox.dialog({
        title: "購買完成",
        message: '<div class="row">  ' +
          '<div class="col-md-12"> ' +
		  '本次訂單編號: EPLAY1234567890 <br /><br />' +
		  '本次訂單補印: <input name="Submit33" type="button" class="reprint" value="確定補印" /> <br />' +
          '</div>  </div>',
        buttons: {
          success: {
            label: "關閉視窗",
            className: "btn-success",
            closeButton: "true"
          }
        }
      }
    );
  };

  
  demos.custom_form2 = function () {
    bootbox.dialog({
        title: "商品資訊",
        message: '<div class="row">  ' +
          '<div class="col-md-12"> ' +
          '產品代號：000294' +
          '<br />※本店數僅可兌換LINE Web Store內之貼圖，請先行確認後再購買唷!※' +
          '<br />本虛擬點數適用於行動通訊軟體 LINE及其周邊服務，儲值本虛擬點數請進入 LINE Web Store : http://store.line.me並依網站指示操作。' +
          '<br />發行人：智冠科技股份有限公司' +
          '<br />地址：高雄市前鎮區擴建路1-16號13樓統一編號：81231585' +
          '<br />負責人：王俊博' +
          '<br />※儲值相關問題之客服聯絡方式' +
          '<br />客服專線：*24H：(02)2651-0754' +
          '<br />客服傳真：*24H：(02)2651-1874' +
          '<br />客服信箱：service@mycard520.com.tw' +
          '<br />※LINE Web Store相關問題之客服聯絡方式' +
          '<br />客服網址：https://line.naver.jp/cs/zh-hant/' +
          '<br />產品一經售出，恕不補發序號；建議保留發票及使用須知作為客服查詢或活動贈獎驗證使用。' +
          '<br />※履約保證責任訊息' +
          '<br />本點數（卡）內容表彰之金額，已經中國信託商金融機構提供足額履約保證，自購買日起至少一年。但保證期間更換金融機構者，由更換後之金融機構接續提供履約保證。' +
          '</div>',
        buttons: {
          success: {
            label: "關閉視窗",
            className: "btn-success",
            closeButton: "true"
          }
        }
      }
    );
  };
  
  
  demos.addaccount = function () {
    bootbox.dialog({
        title: "新增帳號",
        message: '<div class="row">  ' +
          '<div class="col-md-12"> ' +
          '<form id="add"> ' +
          '<ul> ' +
          '<li>帳號: <input name="textfield" type="text" class="black13" value="" size="18" /></li> ' +
          '<li>密碼: <input name="textfield" type="password" class="black13" value="" size="18" /></li> ' +
          '<li>再次輸入密碼: <input name="textfield" type="password" class="black13" value="" size="18" /></li> ' +
          '<li>姓名: <input name="textfield" type="text" class="black13" value="" size="18" /></li> ' +
          '<li>連絡電話: <input name="textfield" type="text" class="black13" value="" size="18" /></li> ' +
		  '<input name="textfield" type="submit" class="add" value="確認新增" size="18" />' +
		  '</ul> ' +

          '</form> ' +			
          '</div>  </div>',
        buttons: {
          success: {
            label: "關閉視窗",
            className: "btn-success",
            closeButton: "true"
          }
        }
      }
    );
  };
  
  
  demos.addstore = function () {
    bootbox.dialog({
        title: "新增分店",
        message: '<div class="row">  ' +
          '<div class="col-md-12"> ' +
          '<form id="add"> ' +
          '<ul> ' +
          '<li>分店代號: <input name="textfield" type="text" class="black13" value="" size="18" /> (最多10個英數字) </li> ' +
          '<li>分店名稱: <input name="textfield" type="text" class="black13" value="" size="18" /> (最多25個中文字</li> ' +
          '<li>分店名稱簡稱: <input name="textfield" type="text" class="black13" value="" size="18" /> (最多10個中文字) </li> ' +
          '<li class="address">分店地址: <input name="textfield" type="text" value="" size="38" /></li> ' +
          '<li>連絡電話: <input name="textfield" type="text" class="black13" value="" size="18" /> 範例：0227889188</li> ' +
          '<li>連絡人: <input name="textfield" type="text" class="black13" value="" size="18" /></li> ' +
          '<li>狀態: <label><input name="search" type="radio" class="black13" value="1" />啟用</label> <label><input name="search" type="radio" class="black13" value="0" />關閉</label></li> ' +
		  '<input name="textfield" type="submit" class="add" value="確認新增" size="18" />' +
		  '</ul> ' +

          '</form> ' +			
          '</div>  </div>',
        buttons: {
          success: {
            label: "關閉視窗",
            className: "btn-success",
            closeButton: "true"
          }
        }
      }
    );
  };

    demos.confirm_buy = function () {
    bootbox.dialog({
        title: "確認購買",
        message: '<div class="row">  ' +
          '<div class="col-md-12"> ' +
		  '本次訂購品項: e-PLAY卡 399點 <br /><br />' +
      '數量: 1 <br /><br />' +
      '是否確認購買:' +
		  '<input name="Submit33" type="button" class="reprint" value="確認" style="margin-left:5px;"/>' +
      '<input name="Submit33" type="button" class="reprint" value="取消" style="margin-left:5px;"/> <br />' +
          '</div>  </div>',
      }
    );
  };  
  

});

