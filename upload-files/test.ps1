$excel = New-Object -ComObject Excel.Application
$workbook = $excel.Workbooks.Open("C:\Users\2000095843\Documents\repos\PRS_Automation\upload-files\test_data-positiveFlow.xlsx")
$workbook.Save()
$excel.Quit()