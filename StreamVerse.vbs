' StreamVerse - cree par Sabir MGALLES
Option Explicit
Dim sh, fso, root, node, url, i, lnk, env
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
root = fso.GetParentFolderName(WScript.ScriptFullName)
url = "http://127.0.0.1:3187"
sh.CurrentDirectory = root

Set lnk = sh.CreateShortcut(sh.SpecialFolders("Desktop") & "\StreamVerse.lnk")
lnk.TargetPath = sh.ExpandEnvironmentStrings("%SystemRoot%\System32\wscript.exe")
lnk.Arguments = """" & WScript.ScriptFullName & """"
lnk.WorkingDirectory = root
lnk.IconLocation = root & "\public\streamverse.ico"
lnk.Description = "StreamVerse - Sabir MGALLES"
lnk.Save

If Not Up() Then
  node = root & "\runtime\node.exe"
  If Not fso.FileExists(node) Then Fail "Fichier manquant : runtime\node.exe. Extrayez tout le ZIP avant de lancer."
  If Not fso.FolderExists(root & "\node_modules") Then Fail "Dossier node_modules manquant. Extrayez tout le ZIP avant de lancer."
  Set env = sh.Environment("PROCESS")
  env("PORT") = "3187"
  env("HOST") = "127.0.0.1"
  env("DATA_DIR") = root & "\data"
  sh.Run """" & node & """ """ & root & "\server.js""", 0, False
  For i = 1 To 60
    WScript.Sleep 500
    If Up() Then Exit For
  Next
  If Not Up() Then Fail "StreamVerse n'a pas pu demarrer. Verifiez que le port 3187 est libre et que le dossier est modifiable."
End If
sh.Run url

Function Up()
  On Error Resume Next
  Dim h
  Set h = CreateObject("MSXML2.ServerXMLHTTP.6.0")
  h.Open "GET", url & "/api/me", False
  h.Send
  Up = False
  If Err.Number = 0 Then Up = (InStr(h.responseText, """empty""") > 0)
End Function

Sub Fail(m)
  MsgBox m, 48, "StreamVerse"
  WScript.Quit 1
End Sub
