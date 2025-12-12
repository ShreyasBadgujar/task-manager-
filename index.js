import express from 'express';
import path from 'path'
import {fileURLToPath} from 'url'
import fs from 'fs'

const app= express();

const __filename= fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

app.set('view engine' ,'ejs')
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  fs.readdir('./files',function(error,files){
     res.render('index',{files:files});
  })
  
});
app.post('/edit',(req,res)=>{
  console.log(req.body.PreviousName)
  fs.rename(`./files/${req.body.PreviousName}`,`./files/${req.body.NewName}`,function(err){
    res.redirect('/')
  })
})
app.get('/edit/:filename',(req,res)=>{
    res.render("edit",{filename:req.params.filename})
})
app.get('/files/:filename',function(req,res){
    const filePath = path.join(__dirname, "files", req.params.filename);

  fs.readFile(`${filePath}`,"utf-8",function(err,filedata){
    console.log(filedata)
    res.render('show',{filename:req.params.filename,filedata:filedata})
  })
})

app.post('/create',function(req,res){
  const title = req.body.Title.trim();
   fs.writeFile(`./files/${title}.txt`,req.body.TaskDescription,function(err){
     res.redirect('/')
   })
})
app.listen(3000,()=>{
    console.log(`Server running on 3000`)
})