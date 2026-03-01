
"use client"
import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import { Divider } from '@mui/material'; 
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import EngazImage from "../../public/assets/images/logo.png"
import Image from 'next/image';
import Navbar from '../Navbar/Navbar';
import DashboardIcon from '@mui/icons-material/Dashboard';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import BrandingWatermarkIcon from '@mui/icons-material/BrandingWatermark';
import SettingsIcon from '@mui/icons-material/Settings';

const drawerWidth = 240;

export default function Saiedbar() {

  
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ width: `calc(100% - ${drawerWidth}px)`, mr: `${drawerWidth}px` }}
      >
      <Navbar/>
      </AppBar>
      
      <Box
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}
      >
        <Toolbar />
        
      </Box>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="right"
      >
     <Typography sx={{ display: 'flex',justifyContent:"center",alignItems:"center", padding:2 }}>
     <Image src={EngazImage} width={150} />
        </Typography>

        
        

        
        <List sx={{padding:"20px"}}>
          {['لوجة التحكم', 'خدمات', ].map((text, index) => (
            <ListItem key={text} disablePadding>
              
              <ListItemButton sx={{border :"2px solid gray",borderRadius:"5px",marginBlock:"2px", }} >
              <ListItemText primary={text}  />
                <ListItemIcon>
                  {index % 2 === 0 ? <DashboardIcon /> :  <MedicalInformationIcon  />  }
                  
                </ListItemIcon>
                
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <List sx={{padding:"20px"}}>
          {[ 'مشاريع ', 'محفظة'].map((text, index) => (
            <ListItem key={text} disablePadding>
              
              <ListItemButton sx={{border :"2px solid gray",borderRadius:"5px",marginBlock:"2px"}}>
              <ListItemText primary={text} />
                <ListItemIcon>
                  {index % 2 === 0 ? <DashboardIcon /> :<AccountTreeIcon/>}
                  
                </ListItemIcon>
                
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <List sx={{padding:"20px"}}>
          {['تزاكر', 'الاشعارات',].map((text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton sx={{border :"2px solid gray",borderRadius:"5px",marginBlock:"2px"}}>
                <ListItemText primary={text} />
                <ListItemIcon>
                  {index % 2 === 0 ? <ConfirmationNumberIcon /> : <NotificationsActiveIcon />}
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <List  sx={{padding:"20px"}}>
          {[ 'التحقق من الهوية ', 'الاعدادات',].map((text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton sx={{border :"2px solid gray",borderRadius:"5px",marginBlock:"2px"}}>
                <ListItemText primary={text} />
                <ListItemIcon>
                  {index % 2 === 0 ? <BrandingWatermarkIcon /> : <SettingsIcon />}
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
       
       
      </Drawer>
    </Box>
  );
}
