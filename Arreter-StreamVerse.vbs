Set fso = CreateObject("Scripting.FileSystemObject")
p = fso.GetParentFolderName(WScript.ScriptFullName) & "\data\server.pid"
If fso.FileExists(p) Then
  id = Trim(fso.OpenTextFile(p).ReadAll)
  CreateObject("WScript.Shell").Run "taskkill /F /FI ""IMAGENAME eq node.exe"" /PID " & id, 0, True
  fso.DeleteFile p
End If
MsgBox "StreamVerse est arrete.", 64, "StreamVerse"
