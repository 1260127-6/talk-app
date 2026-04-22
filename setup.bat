@echo off
echo ========================================
echo   班級備忘錄系統安裝腳本
echo ========================================
echo.

echo 步驟 1: 檢查 Node.js 安裝...
node --version >nul 2>&1
if errorlevel 1 (
    echo 錯誤: Node.js 未安裝或不在 PATH 中
    echo 請先安裝 Node.js (v14 或更高版本)
    echo 下載: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js 已安裝: %node_version%
echo.

echo 步驟 2: 安裝後端依賴...
call npm install
if errorlevel 1 (
    echo 錯誤: 後端依賴安裝失敗
    pause
    exit /b 1
)
echo 後端依賴安裝完成
echo.

echo 步驟 3: 安裝前端依賴...
cd client
call npm install
if errorlevel 1 (
    echo 錯誤: 前端依賴安裝失敗
    cd ..
    pause
    exit /b 1
)
cd ..
echo 前端依賴安裝完成
echo.

echo 步驟 4: 安裝開發工具...
call npm install -g nodemon concurrently
echo 開發工具安裝完成
echo.

echo ========================================
echo   安裝完成！
echo ========================================
echo.
echo 啟動方式:
echo.
echo 1. 開發模式 (推薦):
echo    npm run dev:full
echo.
echo 2. 分別啟動:
echo    終端 1: npm start
echo    終端 2: cd client && npm start
echo.
echo 3. 生產模式:
echo    cd client && npm run build
echo    cd ..
echo    set NODE_ENV=production && npm start
echo.
echo 訪問地址:
echo   前端: http://localhost:3000
echo   後端: http://localhost:5000
echo.
echo ========================================
pause